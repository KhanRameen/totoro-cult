let totoroImages = [
    "https://i.pinimg.com/1200x/a1/c0/ad/a1c0ad20ba1bae63cab755e107a88804.jpg",
    "https://i.pinimg.com/736x/d2/fb/54/d2fb543ea7b92843c3cfc5e38b805059.jpg",
    "https://i.pinimg.com/736x/c4/46/f9/c446f907b4cfba69d71bb73614081f88.jpg",
    "https://i.pinimg.com/736x/11/00/87/110087c93ffa26ccffe091cca283faec.jpg",
    "https://i.pinimg.com/1200x/4e/82/d4/4e82d435eeb1c78a58b70b0288007214.jpg"
]

const imgs = document.getElementsByTagName("img");

for (image of imgs) {
    const index = Math.floor(Math.random() * totoroImages.length)
    image.src = totoroImages[index]
}