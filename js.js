const links=document.querySelectorAll('.nav-btn');
function setActive(targetId){links.forEach(a=>{const isActive=a.dataset.target===targetId;a.classList.toggle('active',isActive);});}
links.forEach(a=>{a.addEventListener('click',e=>{e.preventDefault();const id=a.dataset.target;const el=document.getElementById(id);if(el){el.scrollIntoView({behavior:'smooth',block:'start'});setActive(id);}})});
const sections=document.querySelectorAll('main section');const io=new IntersectionObserver(entries=>{const visible=entries.filter(en=>en.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];if(visible){setActive(visible.target.id);}}, {threshold:[0.55]});sections.forEach(s=>io.observe(s));

// Flip sang mặt sau
document.querySelectorAll('.flip-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.closest('.card-inner').classList.add('flipped');
  });
});

// Quay lại mặt trước
document.querySelectorAll('.close-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const inner = btn.closest('.card-inner');
    inner.classList.remove('flipped');
    inner.querySelector('.video-container').innerHTML = "";
  });
});


// Lật thẻ khi bấm nút "Xem ngay"
document.querySelectorAll('.flip-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.closest('.card-inner').classList.add('flipped');
  });
});

// Quay lại mặt trước
document.querySelectorAll('.close-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const inner = btn.closest('.card-inner');
    inner.classList.remove('flipped');
    // Xóa video khi quay lại
    inner.querySelector('.video-container').innerHTML = "";
  });
});

// Play video khi bấm nút tập
document.querySelectorAll('.play-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const videoUrl = btn.dataset.video;
    const container = btn.closest('.card-back').querySelector('.video-container');

    if (videoUrl.includes("youtube")) {
      container.innerHTML = `<iframe width="100%" height="200" src="${videoUrl}" frameborder="0" allowfullscreen></iframe>`;
    } else {
      container.innerHTML = `<video controls width="100%"><source src="${videoUrl}" type="video/mp4">Trình duyệt không hỗ trợ video.</video>`;
    }
  });
});
const bgVideo = document.getElementById('bgVideo');
//bgVideo.playbackRate = 1.5; // phát chậm lại 70% tốc độ gốc//
//thẻ nhân vật
console.log("JS loaded!");

const characters = [
  { name: "Shoyo Hinata", age: "16", position: "Chắn Giữa(Middle Blocker)", number: "10", hobby: "Ăn ramen, chơi bóng chuyền", school:"Karasuno", schoolLogo:"ảnh logo trường/KARASUNO.jpg", image: "ảnh nhân vật/hinatashoyo.jpg" },
  { name: "Tobio Kageyama", age: "16", position: "Chuyền Hai(Setter)", number: "9", hobby: "Uống sữa, luyện tập",school:"Karasuno", schoolLogo:"ảnh logo trường/KARASUNO.jpg", image: "ảnh nhân vật/tobito kageyama.jpg" },
  { name: "Kenma Kozume", age: "16", position: "Chuyền Hai(Setter)", number: "5", hobby: "Chơi game, mèo",school:"Nekoma", schoolLogo:"ảnh logo trường/NEKOMA.jpg", image: "ảnh nhân vật/kenma.jpg" },
  { name: "Tetsuro Kuroo", age: "17", position: "Chắn Giữa(Middle Blocker), Captain", number: "1", hobby: "Chơi cờ shogi",school:"Nekoma", schoolLogo:"ảnh logo trường/NEKOMA.jpg", image: "ảnh nhân vật/tetsuro kuroo.jpg" },
  { name: "Kotaro Bokuto", age: "17", position: "Tay Đập Cánh (Wing Spiker), Captain", number: "4", hobby: "luyện tập, ăn thịt",school:"Fukurodani", schoolLogo:"ảnh logo trường/FUKURODANI.jpg", image: "ảnh nhân vật/bokto kotaro.jpg" },
  { name: "Wakatoshi Ushijima", age: "18", position: "Tay Đập Cánh (Wing Spiker), Captain", number: "1", hobby: "Chăm sóc cây cối",school:"Shiratorizawa", schoolLogo:"ảnh logo trường/SHIRATORIZAWA.jpg", image: "ảnh nhân vật/Ushijima.jpg" },
  { name: "Toru Oikawa", age: "17", position: "Chuyền Hai(Setter), Captain", number: "1", hobby: "Uống sữa, tập luyện",school:"Aoba Johsai (Seijoh)", schoolLogo:"ảnh logo trường/AOBA JOSAI.jpg", image: "ảnh nhân vật/toru oikawa.jpg" },
  { name: "Atsumu Miya", age: "17", position: "Chuyền Hai(Setter)", number: "7", hobby: "chăm sóc bản thân, bóng chuyền",school:"Inarizaki", schoolLogo:"ảnh logo trường/IZARIZAKI.jpg", image: "ảnh nhân vật/atsumu miya.jpg" },
  { name: "Kourai Hoshiumi", age: "16", position: "Tay Đập Cánh (Wing Spiker)", number: "5", hobby: "Leo núi, bóng chuyền",school:"Kamomedai", schoolLogo:"ảnh logo trường/KAMOMEDAI.jpg", image: "ảnh nhân vật/kourai hoshiumi.jpg" },
  { name: "Kiyoomi Sakusa", age: "17", position: "Tay Đập Cánh (Wing Spiker)", number: "10", hobby: "Chăm sóc sức khỏe, tập luyện",school:"Itachiyama", schoolLogo:"ảnh logo trường/ITACHIYAMA.jpg", image: "ảnh nhân vật/sakusa kiyoomi.jpg" },
  { name: "Motoya Komori", age: "17", position: "Libero(L)", number: "13", hobby: "ăn vặt, ngủ trưa",school:"Itachiyama", schoolLogo:"ảnh logo trường/ITACHIYAMA.jpg", image: "ảnh nhân vật/komori.png" },
  { name: "Aone Takanobu", age: "17", position: "Chắn Giữa(Middle Blocker)", number: "7", hobby: "ăn bột hạt dẻ ngọt, luyện tập", school: "Date Tech High", schoolLogo:"ảnh logo trường/Date Tech High.jpg", image:"ảnh nhân vật/aone.jpg" }
];

let currentIndex = 0;
const modal = document.getElementById("characterModal");
const closeBtn = document.querySelector(".close");
const charImage = document.getElementById("charImage");
const charName = document.getElementById("charName");
const charAge = document.getElementById("charAge");
const charPosition = document.getElementById("charPosition");
const charNumber = document.getElementById("charNumber");
const charHobby = document.getElementById("charHobby");
//const charCatchphrase = document.getElementById("charCatchphrase");//
const charSchool = document.getElementById("charSchool");
const charSchoolLogo = document.getElementById("charSchoolLogo");
const prevBtn = document.getElementById("prevChar");
const nextBtn = document.getElementById("nextChar");

function openModal(index) {
  currentIndex = index;
  const c = characters[currentIndex];
  charImage.src = c.image;
  charName.textContent = c.name;
  charAge.textContent = c.age;
  charPosition.textContent = c.position;
  charNumber.textContent = c.number;
  charHobby.textContent = c.hobby;
  //charCatchphrase.textContent = c.catchphrase;//
  charSchool.textContent = c.school;
  charSchoolLogo.src = c.schoolLogo;
  modal.style.display = "flex";
}

document.querySelectorAll("#characters .card").forEach((card, i) => {
  card.addEventListener("click", () => openModal(i));
});

closeBtn.onclick = () => modal.style.display = "none";
modal.onclick = (e) => { if (e.target === modal) modal.style.display = "none"; };

prevBtn.onclick = () => {
  currentIndex = (currentIndex - 1 + characters.length) % characters.length;
  openModal(currentIndex);
};
nextBtn.onclick = () => {
  currentIndex = (currentIndex + 1) % characters.length;
  openModal(currentIndex);
};

