function sendToWhatsApp(event) {
    event.preventDefault();

    const fullName = document.getElementById('full-name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const date = document.getElementById('date').value;
    if (!fullName || !phone || !date) {
        alert('يرجى ملء جميع الحقول المطلوبة.');
        return;
    }

    const cleanedPhone = phone.replace(/\D/g, '');

    if (cleanedPhone.length < 10) {
        alert('يرجى إدخال رقم هاتف صحيح.');
        return;
    }

    const message = `مرحبًا، أود حجز مسبح Tafza.\nالاسم: ${fullName}\nرقم الهاتف: ${phone}\nتاريخ الحجز: ${date}`;

    const phoneNumber = '213779959640';

    const whatsappUrl = `https://wa.me/213779959640?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;

    try {
        window.open(whatsappUrl, '_blank');
    } catch (error) {
        console.error('خطأ في فتح رابط واتساب:', error);
        alert('حدث خطأ أثناء محاولة إرسال الرسالة. يرجى المحاولة لاحقًا.');
    }
}