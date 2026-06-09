import https from "https";
const getImg = (url: string) => {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      let data = "";
      res.on("data", chunk => data += chunk);
      res.on("end", () => {
        const match = data.match(/<meta property="og:image" content="(.*?)"/);
        resolve(match ? match[1] : "");
      });
    });
  });
};
const urls = [
  "https://postimg.cc/mPhrycsT",
  "https://postimg.cc/nXMLGsJJ",
  "https://postimg.cc/ts7gN1jH",
  "https://postimg.cc/hXhG1JBg",
  "https://postimg.cc/hXhG1JBP",
  "https://postimg.cc/sM124BrX",
  "https://postimg.cc/YvjSz4HW",
  "https://postimg.cc/NKL0kycy",
  "https://postimg.cc/xXqd3k2m",
  "https://postimg.cc/CRtxPFhx",
  "https://postimg.cc/XpsJ5ftD"
];
Promise.all(urls.map(getImg)).then(imgs => console.log(imgs.join("\\n")));
