var author = document.querySelector(".author1");
var content = document.querySelector(".quote");
async function newQuote() {
    let abc = await fetch('https://api.quotable.io/random')
    let data = await abc.json()
    author.innerHTML = `- ${data.author}`;
    content.innerHTML = `“${data.content}”`;
}
newQuote();