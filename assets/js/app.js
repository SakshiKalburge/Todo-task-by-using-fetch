 const cl =  console.log;
const container = document.getElementById('container')




let BASE_URL = 'https://async-await-fetch-default-rtdb.asia-southeast1.firebasedatabase.app'
let POST_URL = `${BASE_URL}/Todos.json`

// const TodosArr = (obj) =>{
//     let TodosArr = []
//     for(const key in obj){
//         obj [key].id = key
//     TodosArr.push(obj[key])
// }
// return TodosArr
// }
// const makeApicall = (apiurl, methodName, msgbody=null)=>{
//     let config_obj ={
//         method:methodName,
//         body:msgbody,
//         headers:{
//             "content-type":'application/json',
//             Auth : 'JWT Token from localstorage!!!'
//         }
//     }
//      return fetch(apiurl, config_obj,).then(res=>{
//         if(!res.ok){
//             throw new Error('Network Error')
//         }
//         return res.json()
//     })
// }
//  makeApicall = (POST_URL, 'GET', null)
// .then(data=>{
//     cl(Data)
// })