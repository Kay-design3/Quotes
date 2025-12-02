const quote = document.getElementById('quote');

const name = document.getElementById('name');

async function getQuote(){
    const url = 'https://api.quotable.io/random';

    const res = await fetch(url);

    const data = await res.json();

    console.log(data);

    let author = data.author;
    let content = data.content;

    update(author, content);
}

function update(author, content){
    quote.innerHTML = content;
    name.innerHTML = author;
}

getQuote();