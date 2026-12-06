/* تطبيق الوضع (داكن/فاتح) المحفوظ قبل رسم الصفحة لتجنب الوميض */
try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}
