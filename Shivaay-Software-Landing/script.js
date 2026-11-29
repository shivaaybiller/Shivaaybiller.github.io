(function ($) {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var paused = reduced;
  var demos = {
    dashboard: ['01', 'Your floor.<br>At a glance.', 'Kaunsi screen free hai, kaunsa session chal raha hai aur next booking kab hai—sab ek clear view mein.', ['Screen-wise session control', 'Player count & flexible duration', 'Advance booking overview']],
    reports: ['02', 'Every collection.<br>A clearer picture.', 'Gaming aur snacks ki sales ko date filters ke saath dekhein. Cash, Online aur Split payment records ka clear breakdown.', ['Revenue & payment collection', 'Customer and session filters', 'Export your records as CSV']],
    royal: ['03', 'One QR.<br>Hours of play.', 'Prepaid playtime ko track karein. QR scan ya manual controls se customer ka remaining time start, pause aur resume karein.', ['Customer-specific QR & timer link', 'Cash / Online / Split payments', 'Time editing & expiry alerts']],
    menu: ['04', 'More snacks.<br>Less stock confusion.', 'Apna drinks aur snacks menu create karein. Session mein items select karein aur quantity ke saath bill update karein.', ['Image-based item selection', 'Limited / unlimited inventory', 'Out of stock status']],
    devices: ['05', 'Session over.<br>You stay in control.', 'Timer end hone ke baad action button se PC Sleep ya PS5 Rest Mode. Helper computer aur device pairing required.', ['Windows PC helper connection', 'Common PS5 helper & pairing', 'Manual action after timer expiry']]
  };
  $('[data-link]').each(function () { var url=(window.SHIVAAY_CONFIG||{})[$(this).data('link')]; if(url && /^(https?:|tel:)/.test(url)) $(this).attr('href',url); });
  $('#year').text(new Date().getFullYear());
  $('.menu-toggle').on('click', function () { var open=$(this).attr('aria-expanded')!=='true'; $(this).attr({'aria-expanded':String(open),'aria-label':open?'Close navigation':'Open navigation'}).text(open?'×':'☰'); $('#nav').toggleClass('open',open); });
  function closeMenu(){ $('.menu-toggle').attr({'aria-expanded':'false','aria-label':'Open navigation'}).text('☰'); $('#nav').removeClass('open'); }
  $('#nav a').on('click',closeMenu);
  $(document).on('keydown',function(e){if(e.key==='Escape' && $('#nav').hasClass('open')){closeMenu();$('.menu-toggle').trigger('focus');}});
  function refreshMotion(){ $('body').toggleClass('motion-paused',paused); $('[data-motion]').each(function(){var name=$(this).attr('data-motion');$(this).attr('src','assets/'+name+(paused?'.webp':'.gif'));}); $('.animation-toggle').text(paused?'▶ Play animations':'Ⅱ Pause animations').attr('aria-pressed',String(paused)); }
  $('.animation-toggle').on('click',function(){paused=!paused;refreshMotion();});
  $('.demo-tabs button').on('click',function(){var key=$(this).data('demo'),d=demos[key];$('.demo-tabs button').attr({'aria-selected':'false',tabindex:'-1'});$(this).attr({'aria-selected':'true',tabindex:'0'});$('#demo-panel').attr('aria-labelledby',this.id);$('#demo-number').text('WORKSPACE / '+d[0]);$('#demo-title').html(d[1]);$('#demo-description').text(d[2]);$('#demo-points').empty();d[3].forEach(function(t){$('<li>').text(t).appendTo('#demo-points');});$('#demo-image').attr({'data-motion':key,alt:$(this).text()+' actual software screenshot tour'});refreshMotion();});
  $('.demo-tabs').on('keydown','button',function(e){var tabs=$('.demo-tabs button'),i=tabs.index(this);if(['ArrowRight','ArrowLeft','Home','End'].includes(e.key)){e.preventDefault();i=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;tabs.eq(i).trigger('click').trigger('focus');}});
  $('[data-plan]').on('click',function(){var p=$(this).data('plan');$('[data-plan]').removeClass('active').attr('aria-pressed','false');$(this).addClass('active').attr('aria-pressed','true');$('.plan').removeClass('selected');$('#plan-'+p).addClass('selected');if(window.innerWidth<601)document.getElementById('plan-'+p).scrollIntoView({behavior:paused?'auto':'smooth',block:'center'});});
  if('IntersectionObserver' in window && !reduced){document.body.classList.add('js-motion');var observer=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}});},{threshold:.08});document.querySelectorAll('.reveal').forEach(function(el){observer.observe(el);});}
  var ticking=false;$(window).on('scroll',function(){if(!ticking){requestAnimationFrame(function(){var max=document.documentElement.scrollHeight-window.innerHeight;$('.scroll-progress').css('width',(max>0?window.scrollY/max*100:0)+'%');ticking=false;});ticking=true;}});
  refreshMotion();
})(jQuery);
