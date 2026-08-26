document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    var username = document.getElementById('username').value;
    var password = document.getElementById('password').value;

    // هنا يمكنك استخدام الأكواد المطلوبة لإرسال اسم المستخدم وكلمة المرور إلى خادم الويب الخاص بك
    console.log('Username:', username);
    console.log('Password:', password);

    // دالة عرض نافذة منبثقة
    alert('تم تسجيل الدخول بنجاح!');

    // تنظيف أنupertiede
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
});
