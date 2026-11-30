const handleGetHomePage = (req, res) => {
    //xử lý logic ở đây gọi dữ liệu từ database, xử lý dữ liệu, ...
    //gọi lại model
    res.send('Hello World! & Nodemon');

}

const handleGetAcb = (req, res) => {
    res.render('sample.ejs') // sử dụng render trong template engine để render file sample.ejs
}

module.exports = {
    handleGetHomePage,
    handleGetAcb
}