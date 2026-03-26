import html2canvas from "html2canvas";
import {jsPDF} from "jspdf";

// jsPDF 初期化，默认使用黑体字
export const initJSPDF = async (pdfTitle, bodyHeader, headerStyle) => {
   const doc = new jsPDF();
   doc.addFont('simhei.ttf', 'simhei', 'normal');
   doc.setFont('simhei');

   // 标题部分，白色背景，居中，粗体，20号字
   doc.autoTable({
      startY: 10,
      body: [[{content: pdfTitle, styles: {halign: 'center', fillColor: 255, fontStyle: 'bold', fontSize: 20}}]],
      didParseCell: function (data) {
         data.cell.styles.font = 'simhei'
      },
   });
   if (bodyHeader != null) {
      // 取得logo图片值
      let base64Img = await getImgBase64('/logo120.png');
      // 头部内容
      doc.autoTable({
         body: bodyHeader,
         didParseCell: function (data) {
            if (headerStyle != null) {
               data.cell.styles.fontSize = headerStyle.fontSize;
               data.cell.styles.cellPadding=headerStyle.cellPadding;
            }
            // 黑体字
            data.cell.styles.font = 'simhei';
            // 白底
            data.cell.styles.fillColor = 255;
         },
         didDrawCell: (data) => {
            // body第一个单元格，添加图片
            if (data.section === 'body' && data.column.index === 0) {
               doc.addImage(base64Img, 'JPEG', data.cell.x + 2, data.cell.y + 2, 20, 20)
            }
         },
      });
   }
   return doc;
};

export const previewPDF = (doc) => {
   let base64 = doc.output('datauristring');
   let pdfWindow = window.open("pdf.html");
   pdfWindow.localStorage.setItem('pdfData',base64);
};

export const downLoadPDF = (dom, fileName) => {
    // 取得滚动条距离顶部位置
    let scrollTop = getScrollTop();
    window.scrollTo(0,0);
    html2canvas(dom, {
       // allowTaint: true, //避免一些不识别的图片干扰，默认为false，遇到不识别的图片干扰则会停止处理html2canvas
       // taintTest: false,
       useCORS: true,
       // Create a canvas with double-resolution.
       scale: 2,
       // Create a canvas with 144 dpi (1.5x resolution).
       dpi: 192,
       // 背景设为白色（默认为黑色）
       background: "#fff",
    }).then(function (canvas) {
       // Html / Canvas 画面 尺寸
       let contentWidth = canvas.width;
       let contentHeight = canvas.height;
 
       // 一页pdf显示html页面生成的canvas高度;（根据比例，算出来的固定值）
       let htmlPageHeight = contentWidth / 595.28 * 841.89;
       //a4纸的尺寸[595.28,841.89]，html页面生成的canvas在pdf中图片的宽高
       let pdfPageWidth = 595.28;
       let pdfPageHeight = 595.28 / contentWidth * contentHeight;
       let pageData = canvas.toDataURL('image/jpeg', 1.0);
       window.scrollTo(0,scrollTop);
       // 画面尺寸小于 一页，则默认为A4，否则：设定指定高度画面
       let pdf = new jsPDF('', 'pt', contentHeight < htmlPageHeight ? 'a4' : [pdfPageWidth, pdfPageHeight + 30]);
       pdf.addImage(pageData, 'JPEG', 0, 0, pdfPageWidth, pdfPageHeight);
       // 保存PDF文件
       pdf.save(fileName);
    });
 };