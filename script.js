// Small helper script for dynamic year and smooth scrolling
document.getElementById('year').textContent = new Date().getFullYear();
document.querySelectorAll('.nav-link').forEach(function(a){
    a.addEventListener('click', function(e){
        e.preventDefault();
        const id = this.getAttribute('href').slice(1);
        const el = document.getElementById(id);
        if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
    });
});
