let form = document.querySelector('form')
let select = document.querySelector('select')
let textarea = document.querySelector('textarea')
let ul = document.querySelector('ul')


const addFeedback = (e) => {
    e.preventDefault()
    let li = document.createElement('li')
    let h1 = document.createElement("h1")
    let p = document.createElement("p")
    let delBtn = document.createElement("button")
    h1.innerText = "Rating : " + select.value
    p.innerText = "Review : " + textarea.value
    delBtn.innerText = "Delete"
    li.className = "list-group-item"
    delBtn.className = "btn btn-danger rounded-0 float-end"
    li.appendChild(h1)
    li.appendChild(p)
    li.appendChild(delBtn)
    ul.appendChild(li)
    form.reset()
}


form.addEventListener("submit", addFeedback)


const removeFeedback = (e) => {
    if (e.target.className.includes('btn-danger')) {
        ul.removeChild(e.target.parentElement)
    }
}

ul.addEventListener("click", removeFeedback)