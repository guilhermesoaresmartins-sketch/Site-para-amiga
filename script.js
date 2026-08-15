const photoInput = document.getElementById("photoInput");
const feed = document.querySelector(".feed");

photoInput.addEventListener("change", function () {

    const file = this.files[0];

    if (!file) {
        return;
    }

    const reader = new FileReader();

    reader.onload = function (event) {

        const article = document.createElement("article");

        article.classList.add("photo-card");

        article.innerHTML = `
            <img src="${event.target.result}" alt="Memória da Ingrid">

            <div class="photo-info">

                <span>agora</span>

                <p>
                    uma memória para guardar.
                </p>

                <button class="heart">♡</button>

            </div>
        `;

        feed.insertBefore(article, feed.firstChild);

        const heart = article.querySelector(".heart");

        heart.addEventListener("click", function () {

            this.classList.toggle("liked");

            if (this.classList.contains("liked")) {
                this.innerHTML = "♥";
            } else {
                this.innerHTML = "♡";
            }

        });

    };

    reader.readAsDataURL(file);

});
