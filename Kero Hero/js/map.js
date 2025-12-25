// البيانات: الخدمات → محافظات → أماكن → رابط Google Maps
const data = {
    police: {
        "القاهرة": {
            "نقطة شرطة التحرير": "https://maps.app.goo.gl/syxbAtjbfWamMG7Y6",
            "قسم شرطة الازبكية": "https://maps.app.goo.gl/SHYtNu2VgNyEy4Yi9"
        },
        "الجيزة": {
            "قسم شرطة العمرانية": "https://maps.app.goo.gl/LMUSHfzPMwY6DyFW8",
            "قسم شرطة الجيزة": "https://maps.app.goo.gl/NbdktRGrzByHp1rF6"
        },
        "سوهاج": {
            "قسم شرطة سوهاج": "https://maps.app.goo.gl/rNDWDmiKt6S6JNgp6"
        }
    },
    ambulance: {
        "القاهرة": {
            "مستشفى القصر العيني": "https://maps.app.goo.gl/nKpimTD6cd1vQfUj9",
            "مستشفى الدمرداش": "https://maps.app.goo.gl/7fJd3G8aDqDYmRTy6"
        },
        "الجيزة": {
            "مستشفى  ام المصريين": "https://maps.app.goo.gl/u7hbkRVCaFswU3kQA",
            "مستشفى الهرم": "https://maps.app.goo.gl/vw6aSh1zqeWi7T2e9"
        },
        "سوهاج": {
            "مستشفى سوهاج العام": "https://maps.app.goo.gl/JhDj6nyfNyCyKH8a8"
        }
    },
    fire: {
        "القاهرة": {
            "محطة إطفاء الزيتون": "https://maps.app.goo.gl/UkVGW7ZNvuqmZ7Z37",
            "محطة إطفاء المعادي": "https://maps.app.goo.gl/4f6MxdVCo5UbbGHu9"
        },
        "الجيزة": {
            "محطة إطفاء الشيخ زايد": "https://maps.app.goo.gl/KRjgRgJEyGdLJkfU6",
            "محطة إطفاء أكتوبر": "https://maps.app.goo.gl/oaPHsFh3ByYg4d8N7"
        },
        "سوهاج": {
            "محطة إطفاء سوهاج": "https://maps.app.goo.gl/mdu8hbN7ipjnqqu8A"
        }
    }
};

const categoryButtons = document.querySelectorAll('.category-btn');
const provinceContainer = document.querySelector('.province-container');
const provinceList = document.getElementById('province-list');
const locationContainer = document.querySelector('.location-container');
const locationList = document.getElementById('location-list');

let selectedCategory = null;

categoryButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        selectedCategory = btn.getAttribute('data-category');
        provinceList.innerHTML = "";
        locationList.innerHTML = "";
        locationContainer.style.display = 'none';

        const provinces = Object.keys(data[selectedCategory]);
        provinces.forEach(prov => {
            const li = document.createElement('li');
            li.textContent = prov;
            li.addEventListener('click', () => {
                showLocations(selectedCategory, prov);
            });
            provinceList.appendChild(li);
        });
        provinceContainer.style.display = 'block';
    });
});

function showLocations(category, province) {
    locationList.innerHTML = "";
    const locations = data[category][province];
    for (const place in locations) {
        const li = document.createElement('li');
        li.textContent = place;
        li.addEventListener('click', () => {
            const url = locations[place];
            window.open(url, "_blank"); // يفتح Google Maps في تبويب جديد
        });
        locationList.appendChild(li);
    }
    locationContainer.style.display = 'block';
}
