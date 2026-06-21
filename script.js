const books = [
    {
        id: 1,
        title: "كتاب العادات السبع للناس الاكثر فعاليه",
        author: "ستيفن كوفي",
        price: 120,
        image: "https://via.placeholder.com/150x200?text=Antichristos" // صورة مؤقتة
    },
    {
        id: 2,
        title: "كتاب سماح أنور",
        author: "د. مصطفى محمود",
        price: 85,
        image: "https://via.placeholder.com/150x200?text=Book2"
    },
    {
        id: 3,
        title: "مقدمة في البرمجة",
        author: "مهندس أحمد",
        price: 200,
        image: "https://via.placeholder.com/150x200?text=Coding"
    }
    ,
    {
        id: 4,
        title: "رواية العشاء الأخير",
        author: "محمد مجدي",
        price: 150, // السعر بالجنيه
        image: "https://via.placeholder.com/150x200?text=The+Last+Supper" // صورة مؤقتة للغلاف
    }
];

// 2. هنمسك المكان اللي هنعرض فيه الكتب في الـ HTML
const booksGrid = document.getElementById('books-grid');

// دالة (Function) عشان تعرض الكتب دي جوه الصفحة
function displayBooks() {
    booksGrid.innerHTML = ""; // فضي المكان الأول
    
    books.forEach(book => {
        // هنعمل تصميم بطاقة الكتاب (Card) لكل كتاب في المصفوفة
        booksGrid.innerHTML += `
            <div class="book-card" style="background:#fff; padding:15px; border-radius:8px; text-align:center; box-shadow:0 2px 5px rgba(0,0,0,0.1);">
                <img src="${book.image}" alt="${book.title}" style="max-width:100%; height:200px; border-radius:4px;">
                <h3 style="font-size:1.1rem; margin:10px 0;">${book.title}</h3>
                <p style="color:#777; font-size:0.9rem;">${book.author}</p>
                <div style="color:#e67e22; font-weight:bold; margin:10px 0;">${book.price} جنيه</div>
                <button onclick="addToCart(${book.id})" style="background:#2c3e50; color:white; border:none; padding:8px 15px; border-radius:5px; cursor:pointer; width:100%;">أضف للسلة</button>
            </div>
        `;
    });
}

// تشغيل الدالة أول ما الصفحة تفتح
displayBooks();
let cart = [];

function addToCart(bookId) {
    // 1. ندور على الكتاب اللي ليه نفس الـ ID اللي ضغطنا عليه
    const selectedBook = books.find(book => book.id === bookId);
    
    // 2. نضيف الكتاب لمصفوفة السلة
    cart.push(selectedBook);
    
    // 3. رسالة تأكيد بسيطة للمستخدم
    alert(selectedBook.title + " تمت إضافته للسلة! 🎉");
    
    // 4. (اختياري) نطبع السلة في الكونسول عشان نتأكد إن البيانات بتتسجل
    console.log("محتويات السلة الحالية:", cart);
}