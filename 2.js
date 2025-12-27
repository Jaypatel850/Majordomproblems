var data = JSON.parse(localStorage.getItem('data')) || {};

var sum = ''
var dailyplanner = document.getElementById('dailyplanner')
var arr = Array.from({length:18},function(elem,idx){
    return  `${idx + 6}:00 - ${idx + 7}:00`
})
arr.forEach(function(elem,idx){
    sum = sum + `<div class="time">
                    <p>${elem}</p>
                    <input type="text" id="${idx}" value="${data[idx] || ''}">
                </div>`
})
dailyplanner.innerHTML = sum
var input = document.querySelectorAll('#dailyplanner input[type="text"]')
input.forEach(function(elem){
    elem.addEventListener('input',function(){
        data[elem.id] = elem.value
        localStorage.setItem('data',JSON.stringify(data))
    })
})