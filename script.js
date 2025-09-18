
let btn=document.getElementById("fetch-btn");
let output=document.getElementById("output");

function renderTable(data,title){
    let html=`<h2>${title}</h2><table><tr>`;

    Object.keys(data[0]).forEach(key =>{
        html+=`<th>${key}</th>`;
    });
    html+="</tr>";


    data.forEach(item=>{
        html+="<tr>";
        Object.values(item).forEach(val=>{
            html+=`<td>${val}</td>`;
        });
        html+="</tr>";
    });
    html+="</table>";
    output.innerHTML+=html;
}


function promiseAPI1(){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            fetch("https://dummyjson.com/posts")
            .then(res=>res.json())
            .then(data=>{
                renderTable(data.posts.slice(0,5),"Posts Data");
                resolve(true);
            })
            .catch(err=>reject(err))
        },1000);
    
    })
}


function promiseAPI2(prevResolved){
    return new Promise((resolve,reject)=>{
        if(prevResolved){
            setTimeout(()=>{
                fetch("https://dummyjson.com/products")
                .then(res=>res.json())
                .then(data=>{
                    renderTable(data.products.slice(0,5),"Products Data");
                    resolve(true);
                }).catch(err=>reject(err))
            },2000);
        }
    })
}


function promiseAPI3(prevResolved){
    return new Promise((resolve,reject)=>{
        if(prevResolved){
            setTimeout(()=>{
                fetch("https://dummyjson.com/todos")
                .then(res=>res.json())
                .then(data=>{
                    renderTable(data.todos.slice(0,5),"Todos Data");
                    resolve(true);
                }).catch(err=> reject(err))
            },3000);
        }
    })
}


btn.addEventListener("click",()=>{
    output.innerHTML="";

    promiseAPI1()
    .then(res1=>promiseAPI2(res1))
    .then(res2=>promiseAPI3(res2))
    .catch(err=>{
        output.innerHTML=`<p style="color:red">Error:${err}</p>`;
    })
})