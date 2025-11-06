const http = require('http')
const server = http.createServer((req, res) => {

   // console.log('someone visited server');
   // res.writehead(200, {'content-Type': 'text/plain'});
    //res.end('hello from my first server');
//});
//const PORT = 3000;
//server.listen(PORT, () =>{
  //  console.log(`server is running on http://localhost:${PORT}`);
//});
if (req.url ==='/api/users' && req.method ==='GET' ){
const users = [
    {id: 1,name:'meena'},
    {id: 2,name:'manjot'},
    {id: 3,name:'anshu'}
];
res.writeHead(200,{'Content-Type': 'application/json'});
res.end(JSON.stringify(users));
}
else if (req.url === '/' ){
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello from my first server!');
}   
});
const PORT = 5000;
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
