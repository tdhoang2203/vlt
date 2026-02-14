// Thay đổi nội dung búc thư ở đây
var letterContent ="     Nay là Valentine, mặc dù mình có gì đó nhưng vẫn chưa phải là bồ nhau, mà thôi Hoàng vẫn muốn làm tí gì đó tặng cho Vy. Dù mình bạn bè hay là sắp tới trở thành một mối quan hệ khác, Hoàng vẫn luôn muốn bên Vy, giúp đỡ được cho Vy nhiều thứ. Hoàng mong mình vẫn bên nhau được lâu dài dù cho có gặp phải chuyện gì. Mình mà gặp phải chuyện gì cãi nhau, Vy cứ để Hoàng nghỉ ngơi chút rồi Hoàng sẽ chủ động nhắn tin làm hoà nha :)). Hoàng chỉ muốn nói dị thoi. Hoàng thương Vy."

// Tốc độ viết chữ. Số càng nhỏ tốc độ càng nhanh. 50 là tốc độ khá phù hợp
durationWrite = 50 

// Hiệu ứng gõ chữ

function effectWrite () {
    var boxLetter = document.querySelector(".letterContent")
    letterContentSplited = letterContent.split("")
    
    letterContentSplited.forEach((val, index) => {
        setTimeout(() => {
            boxLetter.innerHTML += val    
        }, durationWrite* index)
    })
}

window.addEventListener("load", () => {
    setTimeout(() => {
        document.querySelector(".container").classList.add("active")
    }, 500)
})

var openBtn = document.querySelector(".openBtn")
openBtn.addEventListener("click", () => {
    document.querySelector(".cardValentine").classList.add("active")
    document.querySelector(".container").classList.add("close")
})

var cardValentine = document.querySelector(".cardValentine")

cardValentine.addEventListener("click", () => {
    cardValentine.classList.toggle("open")

    if(cardValentine.className.indexOf("open") != -1) {
        setTimeout(effectWrite, 500)
    } else {
        setTimeout(() => {
            document.querySelector(".letterContent").innerHTML = ""
        }, 1000)
    }
})

document.getElementById('btnPlay').addEventListener('click', function() {
    var audio = document.getElementById('myAudio');
    audio.play();
    this.style.display = 'none'; // Ẩn nút sau khi bấm
});