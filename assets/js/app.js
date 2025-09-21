 const cl = console.log;
const container = document.getElementById('container')
const todoForm = document.getElementById('todoForm')
const todoItem = document.getElementById('todoItem')

let BASE_URL = 'https://async-await-fetch-default-rtdb.asia-southeast1.firebasedatabase.app'
let POST_URL = `${BASE_URL}/Todos.json`

// ✅ fix function
const TodosArr = (data) => {
    let todosArr = []
    for (const key in data) {
        data[key].id = key
        todosArr.push(data[key])
    }
    return todosArr
}

// ✅ templating function
const templating = (arr) => {
    let result = '';
    arr.forEach(ele => {
        result += `<li class="list-group-item d-flex justify-content-between align-items-center">
                        <strong>${ele.todoItem}</strong>
                        <div>
                            <i class="fa-solid fa-pen-to-square text-success fa-2x" role="button"></i>
                            <i class="fa-solid fa-trash text-danger fa-2x" role="button"></i>
                        </div>
                    </li>`
    })
    container.innerHTML = result;
}

// ✅ API call wrapper
const makeApicall = (apiurl, methodName, msgbody = null) => {
    let config_obj = {
        method: methodName,
        headers: {
            "content-type": 'application/json',
            Auth: 'JWT Token from localstorage!!!'
        }
    }
    if (msgbody) {
        config_obj.body = JSON.stringify(msgbody)
    }

    return fetch(apiurl, config_obj).then(res => {
        if (!res.ok) {
            throw new Error('Network Error')
        }
        return res.json()
    })
}

// ✅ GET request
makeApicall(POST_URL, 'GET')
    .then(data => {
        cl(data)
        let todosArr = TodosArr(data)
        templating(todosArr)
    })

// ✅ Add Todo
const ontodoAdd = (eve) => {
    eve.preventDefault()

    let Todo_Obj = {
        todoItem: todoItem.value
    }

    makeApicall(POST_URL, 'POST', Todo_Obj)
        .then(res => {
            cl(res)
            let li = document.createElement('li')
            li.className = 'list-group-item d-flex justify-content-between align-items-center'
            li.id = res.name // firebase response me `name` hota hai
            li.innerHTML = `<strong>${Todo_Obj.todoItem}</strong>
                            <div>
                                <i class="fa-solid fa-pen-to-square text-success fa-2x" role="button"></i>
                                <i class="fa-solid fa-trash text-danger fa-2x" role="button"></i>
                            </div>`
            container.prepend(li)
            // todoForm.reset()
        })
}

todoForm.addEventListener('submit', ontodoAdd)

        
        





















todoForm.addEventListener('submit', ontodoAdd)