// //GET
// fetch("http://localhost:3000/studentDetails", {
//   method: "GET",
// })
//   .then((res) => res.json())
//   .then((data) => console.log(data));

// //POST
// let options1 = {
//   "method": "POST",
//   "headers": {
//     "Content-Type": "application/json",
//   },
//   "body": JSON.stringify({
//     "id": "5",
//     "name": "Sri"
//   })
// }

// fetch("http://localhost:3000/studentDetails", options1)
//   .then((res) => {
//     if (res.ok) {
//       console.log(res.status, res.statusText);
//     } else {
//       console.log("Data not added");
//     }
//   })
//   .catch((data1) => console.log(data1))

// //PUT
// let options2={
//     "method":"PUT",
//     "headers":{
//         "Content-Type":"application/json"
//     },
//     "body":JSON.stringify({
//         "id":"5",
//         "name":"Puji"
//     })
// }

// fetch("http://localhost:3000/studentDetails/5",options2)
//   .then((res) => {
//     if (res.ok) {
//       console.log(res.status, res.statusText);
//     } else {
//       console.log("Data not updated");
//     }
//   })
//   .catch((data1) => console.log(data1))

// //PATCH
// let options3={
//  "method":"PATCH",
//  "headers":{
//     "Content-Type":"application/json"
//  },
//  "body":JSON.stringify({
//     "id":"4",
//     "name":"Anjali"
//  })
// }

// fetch("http://localhost:3000/studentDetails/4", options3)
//   .then((res) => {
//     if (res.ok) {
//       console.log(res.status, res.statusText)
//     } else {
//       console.log("Data not updated")
//     }
//   })
//   .catch((data1) => console.log(data1))

// //DELETE
// fetch("http://localhost:3000/studentDetails/5", {
//     "method":"DELETE"
// })
//   .then((res) => {
//     if (res.ok) {
//       console.log(res.status, res.statusText)
//     } else {
//       console.log("Data not deleted")
//     }
//   })
//   .catch((data1) => console.log(data1))

// //DELETE ALL
// fetch("http://localhost:3000/studentDetails")
//   .then((res) => res.json())
//   .then((data) => {
//     for (var i = 0; i < data.length; i++) {
//       fetch(`http://localhost:3000/studentDetails/${data[i].id}`, {
//     "method":"DELETE"
// })
//         .then((res) => {
//           if (res.ok) {
//             console.log(res.status, res.statusText)
//           } else {
//             console.log("Data not deleted")
//           }
//         })
//         .catch((data1) => console.log(data1))
//     }
//   })

// //POST ALL
// let data=[
//     {
//         "id":"1",
//         "name":"Ramya"
//     },
//     {
//         "id":"2",
//         "name":"Nireeha"
//     },
//     {
//         "id":"3",
//         "name":"Prathyusha"
//     },
//     {
//         "id":"4",
//         "name":"Ravali"
//     }
// ]

// let options={
//     "method":"POST",
//     "headers":{
//         "Content-Type":"application/json"
//     }
// }
// for (var i = 0; i < data.length; i++) {
//   let obj = data[i];
//   options.body = JSON.stringify(obj);
//   fetch("http://localhost:3000/studentDetails", options)
//     .then((res) => {
//       if (res.ok) {
//         console.log(res.status, res.statusText);
//       } else {
//         console.log("Data not added");
//       }
//     })
//     .catch((data1) => console.log(data1));
// }

//GET using async
// async function getData(){
// let res=await (await fetch("http://localhost:3000/studentDetails")).json()
//   console.log(res);

// }
// getData()
// async function getData1(){

//   let res=await fetch("http://localhost:3000/studentDetails")
  
//     var res1= await res.json();
//     console.log(res1)
  
// }

// getData1()
// async function getData2(){
// try{
//   let res=await fetch("http://localhost:3000/studentDetails")
//   if(!res.ok){
//     throw new Error("wrong")
//   }
//     var res1= await res.json();
//     console.log(res1)
  
// }catch(error){
//   console.log(error)
// }
// }
// getData2()

//DELETE using async

// async function deleteData() {
//   var res = await fetch("http://localhost:3000/studentDetails/4", {
//     method: "DELETE",
//   });
//   if (res.ok) {
//     console.log(res.status, res.statusText);
//   } else {
//     console.log("Not deleted");
//   }
// }
// deleteData();

// //POST using async

// async function postData() {
//   var res = await fetch("http://localhost:3000/studentDetails", {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify({
//       id: "4",
//       name: "Ravali",
//     }),
//   });
//   if (res.ok) {
//     console.log(res.status, res.statusText);
//   } else {
//     console.log("Not deleted");
//   }
// }

// postData()

//PUT using async
// async function putData(){
//   var res=await fetch("http://localhost:3000/studentDetails/4",{
//     method: "PUT",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify({
//       id: "4",
//       name: "Anjali",
//     })
//   })
//     if (res.ok) {
//     console.log(res.status, res.statusText);
//   } else {
//     console.log("Not Posted");
//   }
// }

// putData()
