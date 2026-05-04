fetch("/products")
    .then(res => res.json())
    .then(data => {
        let output = "";

        data.forEach(p => {
            output += `
            <div>
                <img src = "img.jpg" width = "100"><br>
                ${p.name} <br>
                ${p.price}
            </div><br>`;
        });
        document.getElementById("list").innerHTML = output;
    });