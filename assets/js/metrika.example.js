/* Шаблон счётчика Яндекс.Метрики (коммитится в репозиторий как образец).
   Как подключить свой счётчик:
   1. Скопируйте файл:  cp assets/js/metrika.example.js assets/js/metrika.js
   2. Замените 12345678 на номер вашего счётчика в обоих местах.
   Без файла metrika.js сайт работает как обычно — счётчик просто не загружается
   (в консоли браузера будет безобидный 404 на этот файл). */
(function(m,e,t,r,i,k,a){
    m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
    m[i].l=1*new Date();
    for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
    k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
})(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=12345678', 'ym');

ym(12345678, 'init', {ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", referrer: document.referrer, url: location.href, accurateTrackBounce:true, trackLinks:true});
