document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('whatsapp-booking-form');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const pickup = document.getElementById('pickup').value;
            const drop = document.getElementById('drop').value;
            const date = document.getElementById('date').value;
            const time = document.getElementById('time').value;
            const carType = document.getElementById('car-type').value;
            const phone = document.getElementById('phone').value;

            const message = `*New Booking Request*%0A%0A🚖 *Pickup:* ${pickup}%0A📍 *Drop:* ${drop}%0A📅 *Date:* ${date}%0A⏰ *Time:* ${time}%0A🚗 *Car:* ${carType}%0A📱 *Contact:* ${phone}`;

            const whatsappUrl = `https://wa.me/919640368633?text=${message}`;

            window.open(whatsappUrl, '_blank');
        });
    }
});
