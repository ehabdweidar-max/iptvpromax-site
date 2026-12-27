'use strict';
/* IPTV Pro Max v1.0.9 — Android 1.9.0 parity build + background Recently Added refresh on open (full search, step-by-step Back, category scrolling, Continue Watching posters+remaining, auto-activation). — one legal player app, also on Hisense VIDAA TVs. No embedded content. */
var LS={get:function(k,d){try{var v=localStorage.getItem('ipm_'+k);return v?JSON.parse(v):d;}catch(e){return d;}},
set:function(k,v){try{localStorage.setItem('ipm_'+k,JSON.stringify(v));}catch(e){}}};
var lang=LS.get('lang','en');if(!['ar','en','de','fr','es','pt','tr','it','nl','pl'].includes(lang))lang='en';
var STR={
ar:{home:'الرئيسية',live:'القنوات',movies:'الأفلام',series:'المسلسلات',playlists:'قوائمي',matches:'المباريات',settings:'الإعدادات',fav:'المفضلة',cont:'استكمال المشاهدة',addXt:'إضافة إكستريم',addM3u:'إضافة M3U',paste:'لصق البيانات',host:'رابط السيرفر',user:'اسم المستخدم',pass:'كلمة السر',name:'الاسم',save:'حفظ',play:'تشغيل',loading:'جاري التحميل…',err:'حدث خطأ، تأكد من البيانات والإنترنت',empty:'لا توجد عناصر',trial:function(d){return 'التجربة المجانية: '+d+' يوم متبقي';},activated:'مفعّل مدى الحياة',expired:'انتهت التجربة المجانية',activate:'تفعيل بكود',code:'كود التفعيل',device:'رقم الجهاز',support:'الدعم الفني',subs:'الترجمة',audio:'الصوت',close:'إغلاق',noTracks:'لا توجد مسارات مدمجة',off:'إيقاف',search:'بحث',searchHint:'ابحث عن قناة أو فيلم أو مسلسل…',searchDone:'✅ تم — عرض النتائج',recent:'المضاف حديثًا',all:'الكل',cats:'التصنيفات',welcome:'أضف قائمتك من قسم قوائمي لتبدأ المشاهدة',legal:'ضيف اشتراكك القانوني واستمتع — مشغّل قانوني: لا قنوات أو أفلام مدمجة، المحتوى من اشتراكك الشخصي فقط',lang:'English',del:'حذف',story:'القصة',cast:'طاقم العمل',episodes:'الحلقات',addFav:'☆ مفضلة',remFav:'★ في المفضلة',activeNow:'● نشطة الآن',tapActivate:'اضغط OK للتفعيل',confirmDel:'تأكيد الحذف؟',blocked:'السيرفر حجب الطلبات مؤقتًا (حماية WAF) — انتظر قليلًا ثم حاول مرة واحدة',liveNow:'مباشر',scrubHint:'سهم لتحت للإعدادات',switched:'تم التفعيل'},
en:{home:'Home',live:'Live TV',movies:'Movies',series:'Series',playlists:'My Playlists',matches:'Matches',settings:'Settings',fav:'Favorites',cont:'Continue Watching',addXt:'Add Xtream',addM3u:'Add M3U',paste:'Paste details',host:'Server URL',user:'Username',pass:'Password',name:'Name',save:'Save',play:'Play',loading:'Loading…',err:'Error, check details and internet',empty:'No items',trial:function(d){return 'Free trial: '+d+' days left';},activated:'Lifetime activated',expired:'Free trial ended',activate:'Activate with code',code:'Activation code',device:'Device ID',support:'Technical support',subs:'Subtitles',audio:'Audio',close:'Close',noTracks:'No embedded tracks',off:'Off',search:'Search',searchHint:'Search channels, movies, series…',searchDone:'✅ Done — show results',recent:'Recently Added',all:'All',cats:'Categories',welcome:'Add your playlist from My Playlists to start watching',legal:'Add your legal subscription and enjoy — legal player: no built-in channels or movies; content comes from your own subscription only',lang:'العربية',del:'Delete',story:'Story',cast:'Cast',episodes:'Episodes',addFav:'☆ Favorite',remFav:'★ Favorited',activeNow:'● Active now',tapActivate:'Press OK to activate',confirmDel:'Confirm delete?',blocked:'Server temporarily blocked requests (WAF) — wait a bit, then try once',liveNow:'Live',scrubHint:'Down for settings',switched:'Activated'}};
STR.de={home:'Start',live:'Live-TV',movies:'Filme',series:'Serien',playlists:'Meine Playlists',matches:'Spiele',settings:'Einstellungen',fav:'Favoriten',cont:'Weiter ansehen',addXt:'Xtream hinzufügen',addM3u:'M3U hinzufügen',paste:'Daten einfügen',host:'Server-URL',user:'Benutzername',pass:'Passwort',name:'Name',save:'Speichern',play:'Abspielen',loading:'Lädt…',err:'Fehler, Daten und Internet prüfen',empty:'Keine Einträge',trial:function(d){return 'Kostenlose Testphase: '+d+' Tage übrig';},activated:'Lebenslang aktiviert',expired:'Testphase beendet',activate:'Mit Code aktivieren',code:'Aktivierungscode',device:'Geräte-ID',support:'Technischer Support',subs:'Untertitel',audio:'Audio',close:'Schließen',noTracks:'Keine eingebetteten Spuren',off:'Aus',search:'Suche',recent:'Zuletzt hinzugefügt',all:'Alle',cats:'Kategorien',welcome:'Fügen Sie Ihre Playlist hinzu, um zu starten',legal:'Legaler Player: Inhalte nur aus Ihrem eigenen Abo',lang:'Sprache',del:'Löschen',story:'Handlung',cast:'Besetzung',episodes:'Folgen',addFav:'☆ Favorit',remFav:'★ Favorit',activeNow:'● Aktiv',tapActivate:'Klicken zum Aktivieren',confirmDel:'Löschen bestätigen?',blocked:'Server hat Anfragen vorübergehend blockiert (WAF) — kurz warten, dann einmal versuchen',liveNow:'Live',scrubHint:'Pfeil runter für Einstellungen',switched:'Aktiviert'};
STR.fr={home:'Accueil',live:'TV en direct',movies:'Films',series:'Séries',playlists:'Mes playlists',matches:'Matchs',settings:'Paramètres',fav:'Favoris',cont:'Continuer',addXt:'Ajouter Xtream',addM3u:'Ajouter M3U',paste:'Coller les infos',host:'URL du serveur',user:"Nom d'utilisateur",pass:'Mot de passe',name:'Nom',save:'Enregistrer',play:'Lire',loading:'Chargement…',err:'Erreur, vérifiez les infos et internet',empty:'Aucun élément',trial:function(d){return 'Essai gratuit : '+d+' jours restants';},activated:'Activé à vie',expired:'Essai terminé',activate:'Activer avec un code',code:"Code d'activation",device:"ID de l'appareil",support:'Support technique',subs:'Sous-titres',audio:'Audio',close:'Fermer',noTracks:'Aucune piste intégrée',off:'Désactivé',search:'Recherche',recent:'Récemment ajoutés',all:'Tout',cats:'Catégories',welcome:'Ajoutez votre playlist pour commencer',legal:'Lecteur légal : contenu de votre propre abonnement uniquement',lang:'Langue',del:'Supprimer',story:'Synopsis',cast:'Casting',episodes:'Épisodes',addFav:'☆ Favori',remFav:'★ Favori',activeNow:'● Actif',tapActivate:'Cliquer pour activer',confirmDel:'Confirmer la suppression ?',blocked:'Serveur temporairement bloqué (WAF) — attendez puis réessayez une fois',liveNow:'Direct',scrubHint:'Flèche bas pour les paramètres',switched:'Activé'};
STR.es={home:'Inicio',live:'TV en vivo',movies:'Películas',series:'Series',playlists:'Mis listas',matches:'Partidos',settings:'Ajustes',fav:'Favoritos',cont:'Seguir viendo',addXt:'Añadir Xtream',addM3u:'Añadir M3U',paste:'Pegar datos',host:'URL del servidor',user:'Usuario',pass:'Contraseña',name:'Nombre',save:'Guardar',play:'Reproducir',loading:'Cargando…',err:'Error, revisa los datos e internet',empty:'Sin elementos',trial:function(d){return 'Prueba gratuita: quedan '+d+' días';},activated:'Activado de por vida',expired:'Prueba terminada',activate:'Activar con código',code:'Código de activación',device:'ID del dispositivo',support:'Soporte técnico',subs:'Subtítulos',audio:'Audio',close:'Cerrar',noTracks:'Sin pistas integradas',off:'Apagado',search:'Buscar',recent:'Añadidos recientemente',all:'Todo',cats:'Categorías',welcome:'Añade tu lista para empezar',legal:'Reproductor legal: contenido solo de tu suscripción',lang:'Idioma',del:'Eliminar',story:'Sinopsis',cast:'Reparto',episodes:'Episodios',addFav:'☆ Favorito',remFav:'★ Favorito',activeNow:'● Activa',tapActivate:'Clic para activar',confirmDel:'¿Confirmar eliminación?',blocked:'Servidor bloqueó temporalmente (WAF) — espera e intenta una vez',liveNow:'En vivo',scrubHint:'Flecha abajo para ajustes',switched:'Activado'};
STR.pt={home:'Início',live:'TV ao vivo',movies:'Filmes',series:'Séries',playlists:'Minhas listas',matches:'Jogos',settings:'Definições',fav:'Favoritos',cont:'Continuar a ver',addXt:'Adicionar Xtream',addM3u:'Adicionar M3U',paste:'Colar dados',host:'URL do servidor',user:'Utilizador',pass:'Palavra-passe',name:'Nome',save:'Guardar',play:'Reproduzir',loading:'A carregar…',err:'Erro, verifique os dados e a internet',empty:'Sem itens',trial:function(d){return 'Teste gratuito: restam '+d+' dias';},activated:'Ativado para sempre',expired:'Teste terminado',activate:'Ativar com código',code:'Código de ativação',device:'ID do dispositivo',support:'Suporte técnico',subs:'Legendas',audio:'Áudio',close:'Fechar',noTracks:'Sem faixas incorporadas',off:'Desligado',search:'Pesquisar',recent:'Adicionados recentemente',all:'Tudo',cats:'Categorias',welcome:'Adicione a sua lista para começar',legal:'Leitor legal: conteúdo apenas da sua assinatura',lang:'Idioma',del:'Eliminar',story:'Sinopse',cast:'Elenco',episodes:'Episódios',addFav:'☆ Favorito',remFav:'★ Favorito',activeNow:'● Ativa',tapActivate:'Clique para ativar',confirmDel:'Confirmar eliminação?',blocked:'Servidor bloqueou temporariamente (WAF) — aguarde e tente uma vez',liveNow:'Ao vivo',scrubHint:'Seta para baixo para definições',switched:'Ativado'};
STR.tr={home:'Ana Sayfa',live:'Canlı TV',movies:'Filmler',series:'Diziler',playlists:'Listelerim',matches:'Maçlar',settings:'Ayarlar',fav:'Favoriler',cont:'İzlemeye Devam Et',addXt:'Xtream Ekle',addM3u:'M3U Ekle',paste:'Bilgileri Yapıştır',host:'Sunucu URL',user:'Kullanıcı Adı',pass:'Şifre',name:'Ad',save:'Kaydet',play:'Oynat',loading:'Yükleniyor…',err:'Hata, bilgileri ve interneti kontrol edin',empty:'Öğe yok',trial:function(d){return 'Ücretsiz deneme: '+d+' gün kaldı';},activated:'Ömür boyu etkin',expired:'Deneme bitti',activate:'Kodla Etkinleştir',code:'Etkinleştirme Kodu',device:'Cihaz Kimliği',support:'Teknik Destek',subs:'Altyazı',audio:'Ses',close:'Kapat',noTracks:'Gömülü parça yok',off:'Kapalı',search:'Ara',recent:'Son Eklenenler',all:'Tümü',cats:'Kategoriler',welcome:'Başlamak için listenizi ekleyin',legal:'Yasal oynatıcı: içerik yalnızca kendi aboneliğinizden',lang:'Dil',del:'Sil',story:'Konu',cast:'Oyuncular',episodes:'Bölümler',addFav:'☆ Favori',remFav:'★ Favorilerde',activeNow:'● Aktif',tapActivate:'Etkinleştirmek için tıklayın',confirmDel:'Silme onaylansın mı?',blocked:'Sunucu istekleri geçici olarak engelledi (WAF) — bekleyip bir kez deneyin',liveNow:'Canlı',scrubHint:'Ayarlar için aşağı ok',switched:'Etkinleştirildi'};
STR.it={home:'Home',live:'TV in diretta',movies:'Film',series:'Serie',playlists:'Le mie playlist',matches:'Partite',settings:'Impostazioni',fav:'Preferiti',cont:'Continua a guardare',addXt:'Aggiungi Xtream',addM3u:'Aggiungi M3U',paste:'Incolla dati',host:'URL server',user:'Nome utente',pass:'Password',name:'Nome',save:'Salva',play:'Riproduci',loading:'Caricamento…',err:'Errore, controlla dati e internet',empty:'Nessun elemento',trial:function(d){return 'Prova gratuita: '+d+' giorni rimasti';},activated:'Attivato a vita',expired:'Prova terminata',activate:'Attiva con codice',code:'Codice di attivazione',device:'ID dispositivo',support:'Supporto tecnico',subs:'Sottotitoli',audio:'Audio',close:'Chiudi',noTracks:'Nessuna traccia incorporata',off:'Disattivato',search:'Cerca',recent:'Aggiunti di recente',all:'Tutti',cats:'Categorie',welcome:'Aggiungi la tua playlist per iniziare',legal:'Player legale: contenuti solo dal tuo abbonamento',lang:'Lingua',del:'Elimina',story:'Trama',cast:'Cast',episodes:'Episodi',addFav:'☆ Preferito',remFav:'★ Preferito',activeNow:'● Attiva',tapActivate:'Clicca per attivare',confirmDel:'Confermare eliminazione?',blocked:'Server temporaneamente bloccato (WAF) — attendi e riprova una volta',liveNow:'Diretta',scrubHint:'Freccia giù per impostazioni',switched:'Attivato'};
STR.nl={home:'Home',live:'Live tv',movies:'Films',series:'Series',playlists:'Mijn afspeellijsten',matches:'Wedstrijden',settings:'Instellingen',fav:'Favorieten',cont:'Verder kijken',addXt:'Xtream toevoegen',addM3u:'M3U toevoegen',paste:'Gegevens plakken',host:'Server-URL',user:'Gebruikersnaam',pass:'Wachtwoord',name:'Naam',save:'Opslaan',play:'Afspelen',loading:'Laden…',err:'Fout, controleer gegevens en internet',empty:'Geen items',trial:function(d){return 'Gratis proef: nog '+d+' dagen';},activated:'Levenslang geactiveerd',expired:'Proefperiode beëindigd',activate:'Activeren met code',code:'Activeringscode',device:'Apparaat-ID',support:'Technische ondersteuning',subs:'Ondertiteling',audio:'Audio',close:'Sluiten',noTracks:'Geen ingebedde tracks',off:'Uit',search:'Zoeken',recent:'Recent toegevoegd',all:'Alles',cats:'Categorieën',welcome:'Voeg je afspeellijst toe om te beginnen',legal:'Legale speler: inhoud alleen van je eigen abonnement',lang:'Taal',del:'Verwijderen',story:'Verhaal',cast:'Cast',episodes:'Afleveringen',addFav:'☆ Favoriet',remFav:'★ Favoriet',activeNow:'● Actief',tapActivate:'Klik om te activeren',confirmDel:'Verwijderen bevestigen?',blocked:'Server blokkeerde tijdelijk (WAF) — wacht en probeer één keer',liveNow:'Live',scrubHint:'Pijl omlaag voor instellingen',switched:'Geactiveerd'};
STR.pl={home:'Start',live:'TV na żywo',movies:'Filmy',series:'Seriale',playlists:'Moje playlisty',matches:'Mecze',settings:'Ustawienia',fav:'Ulubione',cont:'Kontynuuj oglądanie',addXt:'Dodaj Xtream',addM3u:'Dodaj M3U',paste:'Wklej dane',host:'URL serwera',user:'Nazwa użytkownika',pass:'Hasło',name:'Nazwa',save:'Zapisz',play:'Odtwórz',loading:'Ładowanie…',err:'Błąd, sprawdź dane i internet',empty:'Brak elementów',trial:function(d){return 'Bezpłatny okres próbny: pozostało '+d+' dni';},activated:'Aktywowano dożywotnio',expired:'Okres próbny zakończony',activate:'Aktywuj kodem',code:'Kod aktywacyjny',device:'ID urządzenia',support:'Wsparcie techniczne',subs:'Napisy',audio:'Audio',close:'Zamknij',noTracks:'Brak wbudowanych ścieżek',off:'Wył.',search:'Szukaj',recent:'Ostatnio dodane',all:'Wszystko',cats:'Kategorie',welcome:'Dodaj swoją playlistę, aby zacząć',legal:'Legalny odtwarzacz: treści tylko z własnej subskrypcji',lang:'Język',del:'Usuń',story:'Fabuła',cast:'Obsada',episodes:'Odcinki',addFav:'☆ Ulubione',remFav:'★ W ulubionych',activeNow:'● Aktywna',tapActivate:'Kliknij, aby aktywować',confirmDel:'Potwierdzić usunięcie?',blocked:'Serwer tymczasowo zablokował (WAF) — poczekaj i spróbuj raz',liveNow:'Na żywo',scrubHint:'Strzałka w dół — ustawienia',switched:'Aktywowano'};
var LANGS=[['en','English'],['ar','العربية'],['de','Deutsch'],['fr','Français'],['es','Español'],['pt','Português'],['tr','Türkçe'],['it','Italiano'],['nl','Nederlands'],['pl','Polski']];

function t(k){return (STR[lang]&&STR[lang][k])||STR.en[k]||k;}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
var content=document.getElementById('content');
var state={screen:'home',chip:'all',searchQ:'',detailItem:null,playlists:LS.get('playlists',[]),activeId:LS.get('activeId',null),cache:{},kind:'live',cat:null,items:[],browseToken:0,gridToken:0,selCat:null};
/* ---- Playlist identity: stable id per playlist; favorites/resume/cache keyed by it ---- */
function newPlId(){return 'pl_'+Date.now().toString(36)+'_'+Math.floor(Math.random()*1e6).toString(36);}
function ensurePlaylistIds(){var changed=false;
state.playlists.forEach(function(pl,i){if(!pl.id){pl.id=newPlId()+'_'+i;changed=true;}});
if(changed)LS.set('playlists',state.playlists);
if(!state.playlists.some(function(pl){return pl.id===state.activeId;})){
var legacyIdx=LS.get('active',0);
state.activeId=state.playlists[legacyIdx]?state.playlists[legacyIdx].id:(state.playlists[0]?state.playlists[0].id:null);
if(state.activeId)LS.set('activeId',state.activeId);}
/* one-time migration of pre-v1.0.2 global favorites/resume to the active playlist */
var ap=activePl();
if(ap){if(LS.get('favs_'+ap.id,null)===null&&LS.get('favs',[]).length)LS.set('favs_'+ap.id,LS.get('favs',[]));
if(LS.get('resume_'+ap.id,null)===null&&LS.get('resume',[]).length)LS.set('resume_'+ap.id,LS.get('resume',[]));}}
function activePl(){for(var i=0;i<state.playlists.length;i++)if(state.playlists[i].id===state.activeId)return state.playlists[i];return state.playlists[0]||null;}
function plKey(kind,pl){pl=pl||activePl();return pl?kind+'_'+pl.id:kind;}
function getFavs(){return LS.get(plKey('favs'),[]);}
function setFavs(v){LS.set(plKey('favs'),v);}
function isLiveItem(it){if(!it)return false;if(it.kind)return it.kind==='live';
var u=(it.url||'').split('?')[0].toLowerCase();
if(u.indexOf('/movie/')>=0||u.indexOf('/series/')>=0)return false;
return u.indexOf('/live/')>=0||/\.(m3u8|ts)$/.test(u);}
/* 1.0.4: live channels never resume; strip any stored position
   (entry stays as recently-watched with pos 0). */
function getResume(){var r=LS.get(plKey('resume'),[]),dirty=false;
r.forEach(function(x){if(isLiveItem(x)&&x.pos){x.pos=0;dirty=true;}});
if(dirty)LS.set(plKey('resume'),r);return r;}
function setResume(v){LS.set(plKey('resume'),v);}
function activatePlaylist(id){state.activeId=id;LS.set('activeId',id);state.items=[];state.selCat=null;scheduleRecentRefresh();}
function deletePlaylist(id){var wasActive=state.activeId===id;
state.playlists=state.playlists.filter(function(pl){return pl.id!==id;});
LS.set('playlists',state.playlists);
['favs_','resume_'].forEach(function(pre){try{localStorage.removeItem('ipm_'+pre+id);}catch(e){}});
try{var dead=[];for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);
if(k&&k.indexOf('ipm_cache_'+id+'_')===0)dead.push(k);}
dead.forEach(function(k){localStorage.removeItem(k);});}catch(e){}
Object.keys(state.cache).forEach(function(k){if(k.indexOf(id+'_')===0)delete state.cache[k];});
if(wasActive){state.activeId=state.playlists[0]?state.playlists[0].id:null;LS.set('activeId',state.activeId);state.items=[];}}
function deviceId(){var d=LS.get('device',null);if(!d){var c='0123456789ABCDEFGHJKMNPQRSTVWXYZ',s='';for(var i=0;i<8;i++)s+=c[Math.floor(Math.random()*32)];d=s.slice(0,4)+'-'+s.slice(4);LS.set('device',d);}return d;}
function trialDaysLeft(){var first=LS.get('first',null);if(!first){first=Date.now();LS.set('first',first);}var left=7-Math.floor((Date.now()-first)/86400000);return left;}
function isActivated(){return LS.get('activated',false)===true;}
function canUse(){return isActivated()||trialDaysLeft()>0;}
/* Regional lifetime price (like Android Egypt edition): Egypt $1, rest $3.
   Country is detected from the public IP (ipwho.is, then ipapi.co) and
   cached for 7 days; if detection fails the price stays $3. */
var pricingCache=LS.get('pricingCountry',null);
var pricingCountry=(pricingCache&&pricingCache.country&&Date.now()-pricingCache.at<7*86400000)?pricingCache.country:null;
var pricingPromise=null;
function isEgypt(){return pricingCountry==='EG';}
function priceUsd(){return isEgypt()?1:3;}
function checkoutRegion(){return isEgypt()?'egypt':'intl';}
function fetchCountry(url){var timeout=new Promise(function(_,reject){setTimeout(function(){reject(new Error('timeout'));},5000);});
return Promise.race([fetch(url),timeout]).then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json();})
.then(function(j){var c=j&&j.country_code;return (typeof c==='string'&&/^[A-Za-z]{2}$/.test(c))?c.toUpperCase():null;});}
function detectCountry(){if(pricingCountry)return Promise.resolve(pricingCountry);
if(pricingPromise)return pricingPromise;
pricingPromise=fetchCountry('https://ipwho.is/').catch(function(){return null;})
.then(function(c){return c||fetchCountry('https://ipapi.co/json/').catch(function(){return null;});})
.then(function(c){if(c){pricingCountry=c;LS.set('pricingCountry',{country:c,at:Date.now()});}
else if(pricingCache&&pricingCache.country)pricingCountry=pricingCache.country;
refreshPricingUI();return pricingCountry;});
return pricingPromise;}
/* ---- D-pad spatial focus ---- */
var focusEl=null;
function focusables(){var els=document.querySelectorAll('#playerWrap:not(.hidden) .focusable, #app .focusable');var out=[];for(var i=0;i<els.length;i++){if(els[i].offsetParent!==null)out.push(els[i]);}return out;}
function setFocus(el){if(focusEl)focusEl.classList.remove('focused');focusEl=el;if(el){el.classList.add('focused');if(el.tagName==='INPUT'||el.tagName==='TEXTAREA'){el.focus();}else if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();try{el.scrollIntoView({block:'nearest',inline:'nearest'});}catch(e){}
if(el.classList&&(el.classList.contains('cat')||el.classList.contains('chip'))&&el.parentNode&&el===el.parentNode.firstElementChild){try{el.parentNode.scrollLeft=0;}catch(e){}}}}
function moveFocus(dir){var els=focusables();if(!els.length)return;if(!focusEl||els.indexOf(focusEl)<0){setFocus(els[0]);return;}
var r=focusEl.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,best=null,bestScore=1e18;
els.forEach(function(el){if(el===focusEl)return;var q=el.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2,dx=x-cx,dy=y-cy;
var rtl=document.documentElement.dir==='rtl';
if(dir==='up'&&dy>=-4)return;if(dir==='down'&&dy<=4)return;
if(dir==='left'&&dx>=-4)return;if(dir==='right'&&dx<=4)return;
var primary=(dir==='up'||dir==='down')?Math.abs(dy):Math.abs(dx);
var secondary=(dir==='up'||dir==='down')?Math.abs(dx):Math.abs(dy);
var score=primary*3+secondary;if(score<bestScore){bestScore=score;best=el;}});
if(best)setFocus(best);}
function firstFocus(){var els=focusables();var target=null;for(var i=0;i<els.length;i++){if(!els[i].classList.contains('menuBtn')){target=els[i];break;}}setFocus(target||els[0]||null);}
document.addEventListener('keydown',function(e){
var playerOpen=!document.getElementById('playerWrap').classList.contains('hidden');
var k=e.keyCode;
if(playerOpen){playerKey(e);return;}
if(focusEl&&focusEl.id==='searchInput'&&(k===13||k===461||k===27)){exitSearchKeyboard();e.preventDefault();return;}
if(k===27&&focusEl&&(focusEl.tagName==='INPUT'||focusEl.tagName==='TEXTAREA')){focusEl.blur();moveFocus('down');e.preventDefault();return;}
if(k===37){moveFocus('left');e.preventDefault();}
else if(k===39){moveFocus('right');e.preventDefault();}
else if(k===38){moveFocus('up');e.preventDefault();}
else if(k===40){moveFocus('down');e.preventDefault();}
else if(k===13){if(focusEl&&focusEl.tagName!=='INPUT'&&focusEl.tagName!=='TEXTAREA'){focusEl.click();e.preventDefault();}}
else if(k===461||k===8){if(focusEl&&(focusEl.tagName==='INPUT'||focusEl.tagName==='TEXTAREA')&&k===8)return;goBack();e.preventDefault();}
});
document.addEventListener('click',function(e){var el=e.target.closest?e.target.closest('.focusable'):null;if(el)setFocus(el);});
var navStack=[];
function captureView(){var scr=state.screen,sel=state.selCat,chip=state.chip||'all',
scroll=content.scrollTop,detail=state.detailItem||null;
var fsrc=focusEl&&focusEl.dataset?focusEl.dataset.src:null;
var fi=focusEl&&focusEl.dataset?focusEl.dataset.i:null;
var fcat=focusEl&&focusEl.dataset?focusEl.dataset.cat:null;
return function(){state.selCat=sel;state.chip=chip;state._keepSel=true;
if(detail){openItem(detail,true);}
else show(scr);
var tries=0;var iv=setInterval(function(){tries++;
content.scrollTop=scroll;
var el=null;
if(fcat!==null&&fcat!==undefined)el=content.querySelector('.cat[data-cat="'+fcat+'"]');
if(!el&&fsrc!==null&&fi!==null)el=content.querySelector('.card[data-src="'+fsrc+'"][data-i="'+fi+'"]');
if(el){setFocus(el);content.scrollTop=scroll;clearInterval(iv);}
else if(tries>20)clearInterval(iv);},150);};} 
function goBack(){stopRelayPoll();if(navStack.length){var fn=navStack.pop();fn();}
else if(state.screen&&state.screen!=='home'){show('home');}
else{showExit();}}
function showExit(){toast(lang==='ar'?'اضغط رجوع مرة أخرى للخروج':'Press Back again to exit');
if(showExit.armed){try{window.close();}catch(e){}}
showExit.armed=true;setTimeout(function(){showExit.armed=false;},2500);}
function toast(msg){var el=document.getElementById('toast');el.textContent=msg;el.classList.remove('hidden');clearTimeout(toast.t);toast.t=setTimeout(function(){el.classList.add('hidden');},3000);}

/* ---- Menu & shell ---- */
var MENU=['home','search','live','movies','series','playlists','matches','settings'];
function renderMenu(){var m=document.getElementById('menu');m.innerHTML=MENU.map(function(s){
return '<button class="focusable menuBtn" data-s="'+s+'">'+esc(t(s))+'</button>';}).join('');
Array.prototype.forEach.call(m.children,function(b){b.onclick=function(){navStack=[];show(b.dataset.s);};});
var tl=document.getElementById('trialLine');
tl.textContent=isActivated()?t('activated'):(trialDaysLeft()>0?t('trial')(trialDaysLeft()):t('expired'));}
setInterval(function(){var d=new Date();document.getElementById('clock').textContent=('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2);},1000);
function show(screen){stopRelayPoll();state.screen=screen;renderMenu();
if(!canUse()&&screen!=='settings'){renderPaywall();return;}
if(screen==='home')renderHome();
else if(screen==='search')renderSearch();
else if(screen==='live')renderBrowse('live');
else if(screen==='movies')renderBrowse('movie');
else if(screen==='series')renderBrowse('series');
else if(screen==='playlists')renderPlaylists();
else if(screen==='matches')renderMatches();
else if(screen==='settings')renderSettings();}
function renderHome(){state.detailItem=null;var fav=getFavs();
var h='<h1>'+esc(t('home'))+'</h1><div class="row" style="margin:14px 0"><button class="focusable btn" id="homeSearch" style="font-size:22px;padding:16px 22px">🔎  '+esc(t('searchHint'))+'</button></div>'+'<p class="small">'+esc(t('welcome'))+'</p><p class="small">'+esc(t('legal'))+'</p>';
h+='<h2>'+esc(t('matches'))+'</h2><div id="homeMatches"></div>';
if(fav.length){h+='<h2>'+esc(t('fav'))+'</h2><div class="grid">'+fav.slice(0,12).map(function(it,i){return cardHtml(it,'fav',i);}).join('')+'</div>';}
content.innerHTML=h;bindCards();bindHomeSearch();firstFocus();loadHomeMatches();}
function matchRow(e){return '<div class="match"><span>'+esc(e.strHomeTeam)+' × '+esc(e.strAwayTeam)+'</span><span>'+esc(e.dateEvent||'')+' '+esc((e.strTime||'').slice(0,5))+'</span></div>';}
function loadHomeMatches(){var w=document.getElementById('homeMatches');if(!w)return;
var cached=LS.get('homeMatches',null);
if(cached&&cached.length)w.innerHTML=cached.slice(0,5).map(matchRow).join('');
var leagues=LEAGUES.slice(0,4),pending=leagues.length,all=[];
leagues.forEach(function(lg){
fetchJson('https://www.thesportsdb.com/api/v1/json/123/eventsnextleague.php?id='+lg.id)
.then(function(r){((r&&r.events)||[]).forEach(function(e){all.push(e);});})
.catch(function(){}).then(function(){if(--pending===0&&all.length){
all.sort(function(a,b){return String(a.dateEvent).localeCompare(String(b.dateEvent));});
LS.set('homeMatches',all.slice(0,10));
var w2=document.getElementById('homeMatches');
if(w2&&state.screen==='home')w2.innerHTML=all.slice(0,5).map(matchRow).join('');}});});}
function cardHtml(it,src,i){var extra='';
if(src==='resume'&&it.dur&&it.pos){var pct=Math.min(100,Math.round(it.pos/it.dur*100));
var left=Math.max(0,it.dur-it.pos);
extra='<div class="prog"><div style="width:'+pct+'%"></div></div><div class="remain">-'+fmt(left)+'</div>';}
return '<div class="focusable card" data-src="'+src+'" data-i="'+i+'">'+
(it.img?'<img loading="lazy" decoding="async" src="'+esc(it.img)+'" onerror="this.style.visibility=\'hidden\'">':'<img>')+
extra+'<div class="t">'+esc(it.name)+'</div></div>';}
function bindCards(){Array.prototype.forEach.call(content.querySelectorAll('.card'),function(c){
c.onclick=function(){var src=c.dataset.src,i=+c.dataset.i;
var it=src==='resume'?getResume()[i]:src==='fav'?getFavs()[i]:state.items[i];
if(it)openItem(it);};});}
/* ---- Playlists ---- */

/* Link correction (parity with Android 1.4.13): accept schemeless links,
   fix https:/host and //host, strip quotes/brackets, and auto-correct
   scheme/port mismatch (https://host:80 -> http, http://host:443 -> https). */
function normalizeUrl(u){u=String(u||'').trim().replace(/^[\s"'<(\[]+/,'').replace(/[\s"'>)\]]+$/,'');
if(!u)return u;
u=u.replace(/^(https?):\/(?=[^\/])/i,'$1://');
if(/^\/\//.test(u))u='http:'+u;
if(!/^https?:\/\//i.test(u))u='http://'+u;
var m=u.match(/^(https?):\/\/([^\/:?#]+)(?::(\d+))?([\/?#].*)?$/i);
if(m){var scheme=m[1].toLowerCase(),host=m[2],port=m[3]?+m[3]:0,rest=m[4]||'';
if(scheme==='https'&&port===80){scheme='http';port=0;}
else if(scheme==='http'&&port===443){scheme='https';port=0;}
else if((scheme==='http'&&port===80)||(scheme==='https'&&port===443))port=0;
u=scheme+'://'+host+(port?':'+port:'')+rest;}
return u;}
function xtreamFromLink(u){var m=String(u||'').match(/^(.+?)\/(?:get|player_api)\.php\?(.+)$/i);if(!m)return null;
var q={};m[2].split('&').forEach(function(kv){var p=kv.split('=');try{q[p[0]]=decodeURIComponent(p.slice(1).join('=')||'');}catch(e){q[p[0]]=p.slice(1).join('=')||'';}});
if(!q.username)return null;
return{type:'xtream',host:normalizeUrl(m[1]),user:q.username,pass:q.password||''};}


/* ---- Search (tester 2026-12-23): prominent on home + menu; searches
   live channels, movies and series of the active playlist. Keyboard:
   Enter / Back / Escape inside the box exits the on-screen keyboard
   (blur) and puts focus on the first result; the Done button does the
   same for remotes whose IME has no obvious Done key. ---- */
function bindHomeSearch(){var b=document.getElementById('homeSearch');
if(b)b.onclick=function(){navStack=[];show('search');};}
function normSearch(x){var v=String(x||'').toLowerCase();
try{v=v.normalize('NFD').replace(/[\u0300-\u036f]/g,'');}catch(e){}
return v.replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[إأآٱا]/g,'ا')
.replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي')
.replace(/[^\p{L}\p{N}]+/gu,' ').replace(/\s+/g,' ').trim();}
function searchMatch(it,q){if(!q)return true;
var hay=normSearch(it.name+' '+(it.catName||it.cat||'')+' '+(it.cast||''));
return q.split(' ').every(function(w){return hay.indexOf(w)>=0;});}
function exitSearchKeyboard(){var inp=document.getElementById('searchInput');
if(inp)inp.blur();
var first=content.querySelector('#searchResults .card');
if(first)setFocus(first);
else{var done=document.getElementById('searchDone');if(done)setFocus(done);}}
function renderSearch(){
content.innerHTML='<h1>🔎 '+esc(t('search'))+'</h1>'+
'<div class="row"><input id="searchInput" class="focusable" placeholder="'+esc(t('searchHint'))+'" style="flex:1;font-size:22px;padding:14px 18px">'+
'<button class="focusable btn" id="searchDone">'+esc(t('searchDone'))+'</button></div>'+
'<p class="small" id="searchStatus">'+esc(activePl()?t('loading'):t('welcome'))+'</p>'+
'<div id="searchResults"></div>';
var inp=document.getElementById('searchInput');
var status=document.getElementById('searchStatus');
var box=document.getElementById('searchResults');
inp.value=state.searchQ||'';
document.getElementById('searchDone').onclick=function(){exitSearchKeyboard();};
var all=[],loaded=false,timer=null,shown=240,lastRows=[];
function draw(){var q=normSearch(inp.value);state.searchQ=inp.value;
lastRows=q?all.filter(function(it){return searchMatch(it,q);}):all;
var rows=lastRows.slice(0,shown);state.items=rows;
box.innerHTML=rows.length?'<div class="grid">'+rows.map(function(it,i){return cardHtml(it,'grid',i);}).join('')+'</div>'+
(lastRows.length>shown?'<div class="row" style="margin-top:18px"><button class="focusable btn" id="searchMore">+ '+(lastRows.length-shown)+'</button></div>':'')
:'<p class="small">'+esc(loaded?t('empty'):t('loading'))+'</p>';
bindCards();
var more=document.getElementById('searchMore');
if(more)more.onclick=function(){shown+=240;draw();var c=box.querySelectorAll('.card')[shown-240];if(c)setFocus(c);};
status.textContent=loaded?String(lastRows.length):t('loading');}
inp.addEventListener('input',function(){clearTimeout(timer);shown=240;
timer=setTimeout(draw,200);});
draw();setFocus(inp);
if(!activePl())return;
var kinds=['live','movie','series'],pending=kinds.length;
kinds.forEach(function(kind){
getCategories(kind).catch(function(){return[];}).then(function(cats){
var names={};(cats||[]).forEach(function(c){names[c.id]=c.name;});
return getItems(kind,null,function(){}).then(function(items){
(items||[]).forEach(function(it){if(!it.catName)it.catName=names[it.cat]||it.cat||'';all.push(it);});
draw();});}).catch(function(){}).then(function(){
if(--pending===0){loaded=true;draw();
if(document.activeElement===inp)setFocus(inp);}});});}

function renderPlaylists(){stopRelayPoll();var h='<h1>'+esc(t('playlists'))+'</h1>';
state.playlists.forEach(function(p){var isAct=activePl()&&p.id===activePl().id;
h+='<div class="row" style="margin-bottom:12px"><button class="focusable btn'+(isAct?' plActive':'')+'" data-act="'+esc(p.id)+'">'+esc(p.name)+' ('+esc(p.type)+') '+(isAct?'<span class="plBadge">'+esc(t('activeNow'))+'</span>':'<span class="plHint">'+esc(t('tapActivate'))+'</span>')+'</button><button class="focusable btn" data-del="'+esc(p.id)+'">'+esc(t('del'))+'</button></div>';});
h+=relayPhoneHtml()+'<h2>'+esc(t('addXt'))+'</h2><label>'+esc(t('paste'))+'</label><textarea id="paste" class="focusable" rows="3"></textarea>'+
'<label>'+esc(t('name'))+'</label><input id="plName" class="focusable">'+
'<label>'+esc(t('host'))+'</label><input id="plHost" class="focusable" placeholder="http://server:port">'+
'<label>'+esc(t('user'))+'</label><input id="plUser" class="focusable">'+
'<label>'+esc(t('pass'))+'</label><input id="plPass" class="focusable" type="password">'+
'<div class="row"><button class="focusable btn" id="saveXt">'+esc(t('save'))+' Xtream</button></div>'+
'<h2>'+esc(t('addM3u'))+'</h2><label>M3U URL</label><input id="m3uUrl" class="focusable">'+
'<div class="row"><button class="focusable btn" id="saveM3u">'+esc(t('save'))+' M3U</button></div>';
content.innerHTML=h;bindRelayPhone();
Array.prototype.forEach.call(content.querySelectorAll('[data-act]'),function(b){b.onclick=function(){
activatePlaylist(b.dataset.act);var pl=activePl();toast('✓ '+t('switched')+': '+(pl?pl.name:''));renderPlaylists();
var nb=content.querySelector('[data-act="'+b.dataset.act+'"]');if(nb)setFocus(nb);};});
Array.prototype.forEach.call(content.querySelectorAll('[data-del]'),function(b){b.onclick=function(){
if(b.dataset.armed!=='1'){b.dataset.armed='1';b.textContent=t('confirmDel');
setTimeout(function(){if(b.isConnected){b.dataset.armed='';b.textContent=t('del');}},3000);return;}
deletePlaylist(b.dataset.del);renderPlaylists();};});
document.getElementById('paste').addEventListener('change',function(){parsePaste(this.value);});
document.getElementById('saveXt').onclick=function(){
var host=val('plHost').replace(/\/+$/,''),user=val('plUser'),pass=val('plPass');
if(!host||!user){toast(t('err'));return;}
host=normalizeUrl(host).replace(/\/+$/,'');
addPlaylist({type:'xtream',name:val('plName')||host,host:host,user:user,pass:pass});};
document.getElementById('saveM3u').onclick=function(){var u=normalizeUrl(val('m3uUrl'));if(!u){toast(t('err'));return;}
var xt=xtreamFromLink(u);if(xt){xt.name=val('plName')||xt.host;addPlaylist(xt);return;}
addPlaylist({type:'m3u',name:val('plName')||'M3U',url:u});};
firstFocus();}
function val(id){var e=document.getElementById(id);return e?e.value.trim():'';}
function addPlaylist(p){p.id=newPlId();state.playlists.push(p);LS.set('playlists',state.playlists);activatePlaylist(p.id);toast('✓');show('home');}
function parsePaste(txt){if(!txt)return;
var m=txt.match(/((?:https?:\/\/)?[^\s]+?)\/(?:get|player_api)\.php\?([^\s]+)/);
if(m){var q={};m[2].split('&').forEach(function(kv){var p=kv.split('=');q[p[0]]=decodeURIComponent(p[1]||'');});
setVal('plHost',normalizeUrl(m[1]));setVal('plUser',q.username||'');setVal('plPass',q.password||'');return;}
var host=(txt.match(/(?:host|server|السيرفر|الرابط)\s*[:：]\s*(\S+)/i)||[])[1];
var user=(txt.match(/(?:username|user|اسم المستخدم|اليوزر)\s*[:：]\s*(\S+)/i)||[])[1];
var pass=(txt.match(/(?:password|pass|كلمة السر|الباسورد)\s*[:：]\s*(\S+)/i)||[])[1];
if(host)setVal('plHost',host);if(user)setVal('plUser',user);if(pass)setVal('plPass',pass);
if(!host&&/\S+\.m3u8?(\?|$)/.test(txt.trim())&&!/\s/.test(txt.trim()))setVal('m3uUrl',normalizeUrl(txt.trim()));}
function setVal(id,v){var e=document.getElementById(id);if(e)e.value=v;}
/* ---- Data layer ---- */
function xtUrl(pl,action,extra){return pl.host+'/player_api.php?username='+encodeURIComponent(pl.user)+'&password='+encodeURIComponent(pl.pass)+(action?'&action='+action:'')+(extra||'');}
/* WAF-gentle serialized fetch: one request at a time, spaced; spacing shrinks only
   after an origin proves friendly (consecutive successes); 403/429/468 = stop, no retries. */
var xtQueue=Promise.resolve(),xtLast=0,blockedUntil={};
function originOf(url){var m=String(url).match(/^(https?:\/\/[^\/]+)/);return m?m[1]:'local';}
function friendlyCount(origin){return (LS.get('friendly',{})[origin])||0;}
function noteFriendly(origin,ok){var f=LS.get('friendly',{});f[origin]=ok?Math.min(50,(f[origin]||0)+1):0;LS.set('friendly',f);}
function spacingFor(origin){var c=friendlyCount(origin);return c>=15?60:c>=5?120:400;}
function xtFetch(url){var origin=originOf(url);
var run=function(){
if(blockedUntil[origin]&&Date.now()<blockedUntil[origin])return Promise.reject(new Error('blocked-wait'));
var wait=Math.max(0,spacingFor(origin)-(Date.now()-xtLast));
return new Promise(function(res){setTimeout(res,wait);}).then(function(){xtLast=Date.now();return fetch(url);})
.then(function(r){
if(r.status===468||r.status===429||r.status===403){noteFriendly(origin,false);
blockedUntil[origin]=Date.now()+60000;throw new Error('blocked-'+r.status);}
if(!r.ok)throw new Error(String(r.status));
noteFriendly(origin,true);return r;});};
var p=xtQueue.then(run,run);xtQueue=p.then(function(){},function(){});return p;}
/* Cache-first: in-memory (fresh <60s = no network) -> localStorage (render instantly,
   refresh in background) -> network. Keys include playlist id, so playlists never mix. */
function memGet(key){var e=state.cache[key];return e&&Date.now()-e.ts<60000?e.data:null;}
function memSet(key,data){state.cache[key]={ts:Date.now(),data:data};}
function diskGet(key){var e=LS.get('cache_'+key,null);return e&&e.data?e.data:null;}
function diskSet(key,data){try{LS.set('cache_'+key,{ts:Date.now(),data:data});}catch(e){}}
function trimItems(items){return items.slice(0,300).map(function(it){return{kind:it.kind,id:it.id,name:it.name,img:it.img,url:it.url,cat:it.cat||'',plot:(it.plot||'').slice(0,300),cast:it.cast||'',rating:it.rating||'',year:it.year||'',added:it.added||0};});}
var refreshAt={},inflight={};
function runLoader(key,loader,trim){
if(inflight[key])return inflight[key];
var p=loader().then(function(data){memSet(key,data);diskSet(key,trim?trim(data):data);return data;});
inflight[key]=p;
var clear=function(){if(inflight[key]===p)delete inflight[key];};
p.then(clear,clear);return p;}
function cacheFirst(key,loader,onCached,trim){
/* Movies/Series all-items (the Recently Added + search source) stay
   fresh in memory for the same ~10 min as the background-refresh
   throttle, so search sees the warmed list instead of a stale
   snapshot; every other key keeps the original 60s freshness. */
var freshMs=/_items_(movie|series)_all$/.test(key)?600000:60000;
var entry=state.cache[key];
if(entry&&Date.now()-entry.ts<freshMs){if(onCached)onCached(entry.data);
if(freshMs===60000&&Date.now()-(refreshAt[key]||0)>600000){refreshAt[key]=Date.now();
runLoader(key,loader,trim).then(function(data){if(onCached)onCached(data);}).catch(function(){});}
return Promise.resolve(entry.data);}
var disk=diskGet(key);if(disk&&onCached)onCached(disk);
return runLoader(key,loader,trim)
.catch(function(e){if(disk)return disk;throw e;});}
function fetchJson(url){return xtFetch(url).then(function(r){return r.json();});}
function fetchText(url){return xtFetch(url).then(function(r){return r.text();});}
function getCategories(kind,onCached){var pl=activePl();if(!pl)return Promise.reject(new Error('nopl'));
var key=pl.id+'_cats_'+kind;
return cacheFirst(key,function(){
if(pl.type==='xtream'){var act=kind==='live'?'get_live_categories':kind==='movie'?'get_vod_categories':'get_series_categories';
return fetchJson(xtUrl(pl,act)).then(function(a){return (a||[]).map(function(c){return{id:String(c.category_id),name:c.category_name};});});}
return loadM3u(pl).then(function(items){var seen={},out=[];items.forEach(function(it){if(it.kind===kind&&!seen[it.cat]){seen[it.cat]=1;out.push({id:it.cat,name:it.cat});}});return out;});
},onCached,null);}
function getItems(kind,catId,onCached){var pl=activePl();if(!pl)return Promise.reject(new Error('nopl'));
var key=pl.id+'_items_'+kind+'_'+(catId||'all');
return cacheFirst(key,function(){
if(pl.type==='m3u'){return loadM3u(pl).then(function(items){return items.filter(function(it){return it.kind===kind&&(!catId||it.cat===catId);});});}
var act=kind==='live'?'get_live_streams':kind==='movie'?'get_vod_streams':'get_series';
var url=xtUrl(pl,act,catId?'&category_id='+encodeURIComponent(catId):'');
return fetchJson(url).then(function(a){return (a||[]).map(function(s){return mapXt(pl,kind,s);});});
},onCached,trimItems);}
/* 1.0.9 (Ehab 2026-12-27): on app open / playlist auto-load, refresh
   Recently Added (Movies + Series) only, in the background after the
   UI is up, so search finds new titles without entering the section.
   Cache-first (existing cache keeps serving meanwhile), sequential
   reuse of the exact Recently Added source getItems(kind,null),
   throttled to ~10 min per playlist (persisted across restarts).
   No live/categories, no full-playlist refresh: M3U is skipped
   because its only source is the whole playlist file. Failures are
   silent and leave the cache untouched; search still fetches on its
   own if this was throttled/skipped. No player/buffer changes. */
var recentBgTimer=null;
function scheduleRecentRefresh(){
if(recentBgTimer)clearTimeout(recentBgTimer);
recentBgTimer=setTimeout(function(){recentBgTimer=null;refreshRecentBackground();},2000);}
function refreshRecentBackground(){
var pl=activePl();if(!pl||pl.type!=='xtream'||!canUse())return;
var now=Date.now(),last=LS.get('recentRefreshAt_'+pl.id,0)||0;
if(now-last<600000)return;
LS.set('recentRefreshAt_'+pl.id,now);
getItems('movie',null).catch(function(){}).then(function(){
if(!activePl()||activePl().id!==pl.id)return;
return getItems('series',null).catch(function(){});}).catch(function(){});}
function mapXt(pl,kind,s){var id=s.stream_id||s.series_id;
var ext=kind==='live'?'ts':(s.container_extension||'mp4');
var base=kind==='live'?'live':kind==='movie'?'movie':'series';
return{kind:kind,id:String(id),name:s.name||s.title||'',img:s.stream_icon||s.cover||'',
url:pl.host+'/'+base+'/'+encodeURIComponent(pl.user)+'/'+encodeURIComponent(pl.pass)+'/'+id+'.'+ext,
cat:String(s.category_id||''),plot:s.plot||'',cast:s.cast||'',rating:s.rating||'',year:(s.releaseDate||s.releasedate||'').slice(0,4),added:s.added||0};}
function loadM3u(pl){var key=pl.id+'_m3u';var mem=memGet(key);if(mem)return Promise.resolve(mem);
var url=normalizeUrl(pl.url);return fetchText(url).then(function(txt){var items=parseM3u(txt,url);memSet(key,items);return items;});}
function parseM3u(txt,baseUrl){var lines=String(txt||'').split(/\r?\n/),out=[],cur=null;
function attr(line,n){var m=line.match(new RegExp(n+'\s*=\s*"([^"]*)"'))||line.match(new RegExp(n+"\s*=\s*'([^']*)'"));return m?m[1]:'';}
function resolve(u){if(!/^https?:\/\//i.test(u)&&baseUrl&&(/^[\/.]/.test(u)||!/^[^\/]+\.[^\/]+/.test(u))){
try{return new URL(u,baseUrl).href;}catch(e){}}
return normalizeUrl(u);}
lines.forEach(function(line){line=line.trim();
if(line.indexOf('#EXTINF')===0){var name=line.split(',').slice(1).join(',').trim()||attr(line,'tvg-name');
cur={name:name,img:attr(line,'tvg-logo'),cat:attr(line,'group-title')||'M3U'};}
else if(line&&line[0]!=='#'){
if(!cur)cur={name:'',img:'',cat:'M3U'};
cur.url=resolve(line);if(!cur.name)cur.name=cur.url.split('/').pop()||'Channel';
var g=(cur.cat+' '+cur.name).toLowerCase();
cur.kind=/movie|film|vod|أفلام/.test(g)?'movie':/series|مسلسل/.test(g)?'series':'live';
cur.id=cur.url;out.push(cur);cur=null;}});
return out.slice(0,20000);}

/* ---- Browse & detail ---- */
function errText(e){return e&&String(e.message||e).indexOf('blocked')===0?t('blocked'):t('err');}
function renderBrowse(kind){state.kind=kind;state.detailItem=null;if(state._keepSel){state._keepSel=false;}else{state.selCat=null;state.chip='all';}
var token=(state.browseToken=(state.browseToken||0)+1);
var title=t(kind==='live'?'live':kind==='movie'?'movies':'series');
content.innerHTML='<h1>'+esc(title)+'</h1><p class="small">'+esc(t('loading'))+'</p>';
if(!activePl()){content.innerHTML='<h1>'+esc(t('playlists'))+'</h1><p class="small">'+esc(t('welcome'))+'</p>';firstFocus();return;}
var renderedCats='';
function drawCats(cats){if(token!==state.browseToken)return;
var json=JSON.stringify(cats);if(json===renderedCats)return;var firstDraw=!renderedCats;renderedCats=json;
var hadFocusCat=focusEl&&focusEl.classList&&focusEl.classList.contains('cat')?focusEl.dataset.cat:null;
var cont=getResume().map(function(it,i){return{it:it,i:i};}).filter(function(x){return x.it.kind===kind;});
var h='<h1>'+esc(title)+'</h1><div class="row scrollRow" id="chips">';
[['all',t('all')],['fav','★ '+t('fav')],['recent',t('recent')],['cont',t('cont')]].forEach(function(c){
h+='<button class="focusable chip'+((state.chip||'all')===c[0]?' plActive':'')+'" data-chip="'+c[0]+'">'+esc(c[1])+'</button>';});
h+='</div><div class="row scrollRow" id="cats">';
cats.forEach(function(c){h+='<button class="focusable cat'+(state.selCat===c.id?' plActive':'')+'" data-cat="'+esc(c.id)+'">'+esc(c.name)+'</button>';});
h+='</div>';
if(cont.length&&(state.chip||'all')!=='cont'){
h+='<h2>'+esc(t('cont'))+'</h2><div class="grid">'+cont.slice(0,12).map(function(x){return cardHtml(x.it,'resume',x.i);}).join('')+'</div>';}
h+='<div id="gridWrap" style="margin-top:24px"><p class="small">'+esc(t('loading'))+'</p></div>';
content.innerHTML=h;bindCards();
Array.prototype.forEach.call(content.querySelectorAll('.chip'),function(b){b.onclick=function(){
state.chip=b.dataset.chip;if(state.chip!=='all')state.selCat=null;state._keepSel=true;renderBrowse(kind);};});
Array.prototype.forEach.call(content.querySelectorAll('.cat'),function(b){b.onclick=function(){
state.selCat=b.dataset.cat||null;state.chip='all';loadGrid(kind,state.selCat);
Array.prototype.forEach.call(content.querySelectorAll('.cat'),function(x){x.classList.toggle('plActive',x===b);});};});
loadGrid(kind,state.selCat);
if(firstDraw)firstFocus();
else if(hadFocusCat!==null){var nb=content.querySelector('.cat[data-cat="'+hadFocusCat+'"]');if(nb)setFocus(nb);}
if(!focusEl||!document.contains(focusEl))firstFocus();}
getCategories(kind,drawCats).then(drawCats).catch(function(e){
if(token!==state.browseToken||renderedCats)return;
content.innerHTML='<h1>'+esc(errText(e))+'</h1>';firstFocus();});}
function loadGrid(kind,catId){var token=(state.gridToken=(state.gridToken||0)+1);
var w=document.getElementById('gridWrap');if(!w)return;
var shown=180,allItems=[];
function draw(items){if(token!==state.gridToken)return;var wrap=document.getElementById('gridWrap');if(!wrap)return;
allItems=items;state.items=items;
var focusWasInGrid=focusEl&&wrap.contains(focusEl);
var rows=items.slice(0,shown);
wrap.innerHTML=items.length?'<div class="grid">'+rows.map(function(it,i){return cardHtml(it,'grid',i);}).join('')+'</div>'+
(items.length>shown?'<div class="row" style="margin-top:18px"><button class="focusable btn" id="gridMore">+ '+(items.length-shown)+'</button></div>':'')
:'<p class="small">'+esc(t('empty'))+'</p>';
bindCards();
var more=document.getElementById('gridMore');
if(more)more.onclick=function(){shown+=180;draw(allItems);
var c=wrap.querySelectorAll('.card')[shown-180];if(c)setFocus(c);};
if(focusWasInGrid&&(!focusEl||!document.contains(focusEl))){var c=wrap.querySelector('.card');if(c)setFocus(c);}}
var chip=state.chip||'all';
if(chip==='fav'){draw(getFavs().filter(function(it){return it.kind===kind;}));return;}
if(chip==='cont'){draw(getResume().filter(function(it){return it.kind===kind;}));return;}
if(chip==='recent'){getItems(kind,null,draw).then(function(items){
draw(items.slice().sort(function(a,b){return (b.added||0)-(a.added||0);}).slice(0,200));})
.catch(function(e){if(w)w.innerHTML='<p class="small">'+esc(errText(e))+'</p>';});return;}
getItems(kind,catId,draw).then(draw).catch(function(e){
var wrap=document.getElementById('gridWrap');
if(wrap&&token===state.gridToken)wrap.innerHTML='<p class="small">'+esc(errText(e))+'</p>';});}
function openItem(it,noPush){if(it.kind==='live'){play(it);return;}
if(!noPush)navStack.push(captureView());
state.detailItem=it;
var favs=getFavs(),isFav=favs.some(function(f){return f.url===it.url;});
content.innerHTML='<div class="detail">'+(it.img?'<img class="poster" src="'+esc(it.img)+'">':'<img class="poster">')+
'<div><h1>'+esc(it.name)+'</h1><div class="meta">'+esc([it.year,it.rating?'★ '+it.rating:''].join('  '))+'</div>'+
'<div class="row"><button class="focusable btn" id="dPlay">▶ '+esc(t('play'))+'</button>'+
'<button class="focusable btn" id="dFav">'+esc(isFav?t('remFav'):t('addFav'))+'</button></div>'+
'<h2>'+esc(t('story'))+'</h2><p class="plot" id="dPlot">'+esc(it.plot||t('loading'))+'</p>'+
(it.cast?'<h2>'+esc(t('cast'))+'</h2><div class="row">'+it.cast.split(/[,،]/).map(function(n){n=n.trim();return n?'<button class="focusable btn actorBtn" data-actor="'+esc(n)+'">'+esc(n)+'</button>':'';}).join('')+'</div>':'')+
'<div id="dEps"></div></div></div>';
firstFocus();
document.getElementById('dPlay').onclick=function(){if(it.kind==='series')loadEpisodes(it);else play(it);};
document.getElementById('dFav').onclick=function(){toggleFav(it);
var nowFav=getFavs().some(function(f){return f.url===it.url;});
document.getElementById('dFav').textContent=nowFav?t('remFav'):t('addFav');};
Array.prototype.forEach.call(content.querySelectorAll('.actorBtn'),function(b){
b.onclick=function(){openActor(b.dataset.actor);};});
enrichDetail(it);
if(it.kind==='series')loadEpisodes(it);}
function openActor(name){navStack.push(captureView());state.detailItem=null;
content.innerHTML='<h1>'+esc(name)+'</h1><p class="small" id="actorStatus">'+esc(t('loading'))+'</p><div id="actorGrid"></div>';
firstFocus();var found=[],pending=2;
function draw(){state.items=found;
var g=document.getElementById('actorGrid');if(!g)return;
g.innerHTML=found.length?'<div class="grid">'+found.slice(0,240).map(function(it,i){return cardHtml(it,'grid',i);}).join('')+'</div>'
:'<p class="small">'+esc(pending?t('loading'):t('empty'))+'</p>';
bindCards();
var st=document.getElementById('actorStatus');if(st)st.textContent=pending?t('loading'):String(found.length);}
draw();
['movie','series'].forEach(function(kind){
getItems(kind,null,function(){}).then(function(items){
(items||[]).forEach(function(it){
if(it.cast&&normSearch(it.cast).indexOf(normSearch(name))>=0)found.push(it);});
draw();}).catch(function(){}).then(function(){if(--pending===0)draw();});});}
function toggleFav(it){var favs=getFavs();var i=favs.findIndex(function(f){return f.url===it.url;});
if(i>=0)favs.splice(i,1);else favs.unshift(it);setFavs(favs.slice(0,200));}
function wikiSummary(name){var clean=name.replace(/[\[\(].*?[\]\)]/g,'').trim();
var langs=lang==='ar'?['ar','en']:['en','ar'];
function tryLang(i){if(i>=langs.length)return Promise.resolve('');
return fetchJson('https://'+langs[i]+'.wikipedia.org/w/api.php?action=query&list=search&srsearch='+encodeURIComponent(clean)+'&format=json&origin=*')
.then(function(r){var hits=r.query&&r.query.search;if(!hits||!hits.length)return tryLang(i+1);
return fetchJson('https://'+langs[i]+'.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(hits[0].title))
.then(function(s){return s.extract||'';});}).catch(function(){return tryLang(i+1);});}
return tryLang(0);}
function loadEpisodes(it){var pl=activePl(),w=document.getElementById('dEps');if(!w)return;
if(!pl||pl.type!=='xtream'){w.innerHTML='<p class="small">'+esc(t('empty'))+'</p>';return;}
w.innerHTML='<h2>'+esc(t('episodes'))+'</h2><p class="small">'+esc(t('loading'))+'</p>';
fetchJson(xtUrl(pl,'get_series_info','&series_id='+encodeURIComponent(it.id))).then(function(info){
var eps=[],seasons=info.episodes||{};
Object.keys(seasons).sort().forEach(function(sn){(seasons[sn]||[]).forEach(function(ep){
eps.push({kind:'movie',name:it.name+' S'+sn+'E'+ep.episode_num+' '+(ep.title||''),img:it.img,
url:pl.host+'/series/'+encodeURIComponent(pl.user)+'/'+encodeURIComponent(pl.pass)+'/'+ep.id+'.'+(ep.container_extension||'mp4')});});});
state.items=eps;
w.innerHTML='<h2>'+esc(t('episodes'))+'</h2><div class="grid">'+eps.slice(0,120).map(function(e,i){return cardHtml(e,'grid',i);}).join('')+'</div>';
bindCards();}).catch(function(){w.innerHTML='<p class="small">'+esc(t('err'))+'</p>';});}
/* ---- Player ---- */
var video=document.getElementById('video'),curItem=null,chromeTimer=null;
function togglePlay(){if(video.paused)video.play();else video.pause();
var f=document.getElementById('ppFlash');
if(!f){f=document.createElement('div');f.id='ppFlash';document.getElementById('playerWrap').appendChild(f);}
f.textContent=video.paused?'⏸':'▶';f.classList.remove('hidden');
clearTimeout(togglePlay.t);togglePlay.t=setTimeout(function(){f.classList.add('hidden');},700);}
function play(it){clearExtTracks();curItem=it;endScrub(false);hideReadout();
document.getElementById('playerWrap').classList.remove('hidden');
document.getElementById('pTitle').textContent=it.name;
document.getElementById('btnSubs').textContent=t('subs');
document.getElementById('btnAudio').textContent=t('audio');
document.getElementById('btnClose').textContent=t('close');
if(window._hls){try{window._hls.destroy();}catch(e){}window._hls=null;}
if(/\.m3u8(\?|$)/i.test(it.url)&&window.Hls&&Hls.isSupported()){window._hls=new Hls({enableWorker:true});window._hls.loadSource(it.url);window._hls.attachMedia(video);}
else video.src=it.url;
var resume=getResume(),found=resume.filter(function(r){return r.url===it.url;})[0];
video.onloadedmetadata=function(){if(!isLiveItem(it)&&found&&found.pos>10&&video.duration&&found.pos<video.duration-30)video.currentTime=found.pos;};
video.play().catch(function(){pMsg(t('err'));});
hideChrome();updateTimeline();saveResume(it,isLiveItem(it)?0:(found?found.pos:0));}
/* Subtitles: embedded tracks via menu, plus user-chosen external
   search/download (relay). Nothing is auto-searched or auto-enabled on play. */
function saveResume(it,pos){var r=getResume().filter(function(x){return x.url!==it.url;});
var dur=(curItem&&curItem.url===it.url&&isFinite(video.duration))?Math.floor(video.duration):(it.dur||0);
r.unshift({kind:it.kind,name:it.name,img:it.img,url:it.url,pos:isLiveItem(it)?0:(pos||0),dur:dur});setResume(r.slice(0,24));}
setInterval(function(){if(curItem&&!video.paused&&video.currentTime>5)saveResume(curItem,Math.floor(video.currentTime));},5000);
function fmt(s){s=Math.floor(s||0);var h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;
return (h?h+':':'')+('0'+m).slice(-2)+':'+('0'+x).slice(-2);}
function pMsg(m){document.getElementById('pMsg').textContent=m||'';}
/* ---- Seek & controls (v1.0.3, Ehab-approved) ----
   OK shows controls with focus on the timeline. Left/Right seeks
   IMMEDIATELY 10s; repeated presses / holding accelerate 30s -> 60s.
   No scrub preview, no OK-to-commit. Down from the timeline goes to
   the buttons row below (subtitles first), Up from the buttons
   returns to the timeline. Buttons keep focus highlighting; the
   timeline is never shaded (see CSS). Controls auto-hide after 5s.
   Magic Remote click on the timeline seeks straight to that point. */
var seekGesture={presses:0,lastDir:0,lastAt:0,lastApplied:0,base:0,target:0};
function seekable(){return isFinite(video.duration)&&video.duration>0;}
function clampTime(x){return Math.max(0,seekable()?Math.min(video.duration,x):x);}
function showReadout(main,sub){var el=document.getElementById('seekReadout');
el.innerHTML=esc(main)+(sub?'<span class="sub">'+esc(sub)+'</span>':'');
el.classList.remove('hidden');clearTimeout(showReadout.t);
showReadout.t=setTimeout(hideReadout,1600);}
function hideReadout(){document.getElementById('seekReadout').classList.add('hidden');}
function updateTimeline(){var pos=video.currentTime||0;
var pct=seekable()?Math.max(0,Math.min(100,pos/video.duration*100)):0;
document.getElementById('tlFill').style.width=pct+'%';
document.getElementById('tlKnob').style.left=pct+'%';
document.getElementById('pTime').textContent=seekable()?(fmt(pos)+' / '+fmt(video.duration)):t('liveNow');}
video.addEventListener('timeupdate',updateTimeline);
video.addEventListener('loadedmetadata',updateTimeline);
function seekStepSec(presses){return presses<=2?10:presses<=4?30:60;}
function seekStep(dir,isRepeat){
if(!seekable()){showReadout(t('liveNow'));return;}
var now=Date.now();
if(isRepeat&&now-seekGesture.lastApplied<300){seekGesture.lastAt=now;if(!document.getElementById('chrome').classList.contains('hidden'))showChrome(true);return;}
if(dir!==seekGesture.lastDir||now-seekGesture.lastAt>1500){
seekGesture.presses=1;seekGesture.base=video.currentTime;seekGesture.target=video.currentTime;}
else seekGesture.presses++;
seekGesture.lastDir=dir;seekGesture.lastAt=now;seekGesture.lastApplied=now;
seekGesture.target=clampTime(seekGesture.target+dir*seekStepSec(seekGesture.presses));
video.currentTime=seekGesture.target;updateTimeline();
var delta=Math.round(seekGesture.target-seekGesture.base);
showReadout((delta<0?'-':'+')+fmt(Math.abs(delta))+'  '+fmt(seekGesture.target)+' / '+fmt(video.duration));
/* Keep controls alive if already open; hidden seek shows readout only. */
if(!document.getElementById('chrome').classList.contains('hidden'))showChrome(true);}
function seekBy(sec){seekGesture.presses=0;seekGesture.lastDir=0;seekStep(sec<0?-1:1,false);}
function showChrome(keepFocus){document.getElementById('chrome').classList.remove('hidden');
clearTimeout(chromeTimer);
chromeTimer=setTimeout(hideChrome,5000);
updateTimeline();
if(!keepFocus)setFocus(document.getElementById('timeline'));}
function hideChrome(){
document.getElementById('chrome').classList.add('hidden');
document.getElementById('trackPanel').classList.add('hidden');}
function closePlayer(){hideReadout();seekGesture.presses=0;seekGesture.lastDir=0;
if(curItem)saveResume(curItem,Math.floor(video.currentTime||0));
video.pause();video.removeAttribute('src');video.load();curItem=null;
document.getElementById('playerWrap').classList.add('hidden');pMsg('');firstFocus();}
function playerKey(e){var k=e.keyCode,chromeOpen=!document.getElementById('chrome').classList.contains('hidden');
var onTimeline=focusEl&&focusEl.id==='timeline';
var inTrack=focusEl&&document.getElementById('trackPanel').contains(focusEl);
var onBtn=focusEl&&focusEl.classList&&focusEl.classList.contains('pbtn');
if(k===461||k===8){if(chromeOpen)hideChrome();else closePlayer();e.preventDefault();return;}
if(k===13){if(!chromeOpen)showChrome();
else if(onTimeline){togglePlay();showChrome(true);}
else if(focusEl)focusEl.click();e.preventDefault();return;}
if(k===415){video.play();return;}if(k===19){video.pause();return;}
if(k===412||k===417){seekStep(k===412?-1:1,e.repeat);e.preventDefault();return;}
if(k===37||k===39){var dir=k===37?-1:1;
if(chromeOpen&&(onBtn||inTrack)){moveFocus(k===37?'left':'right');showChrome(true);}
else seekStep(dir,e.repeat);
e.preventDefault();return;}
if(k===38||k===40){if(!chromeOpen){showChrome();}
else if(inTrack){moveFocus(k===38?'up':'down');showChrome(true);}
else if(onTimeline&&k===40){setFocus(document.getElementById('btnSubs'));showChrome(true);}
else if(onBtn&&k===38){setFocus(document.getElementById('timeline'));showChrome(true);}
else showChrome(true);
e.preventDefault();return;}}
document.getElementById('btnPlay').onclick=function(){togglePlay();showChrome(true);};
document.getElementById('btnBack10').onclick=function(){seekBy(-10);showChrome(true);setFocus(document.getElementById('btnBack10'));};
document.getElementById('btnFwd10').onclick=function(){seekBy(10);showChrome(true);setFocus(document.getElementById('btnFwd10'));};
document.getElementById('btnClose').onclick=closePlayer;
document.getElementById('btnSubs').onclick=function(){trackMenu('subs');};
document.getElementById('btnAudio').onclick=function(){trackMenu('audio');};
/* Magic Remote: click anywhere on the timeline to seek there immediately */
document.getElementById('timeline').addEventListener('click',function(e){
if(!seekable()){showReadout(t('liveNow'));return;}
var r=this.getBoundingClientRect();if(!r.width)return;
var ratio=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));
video.currentTime=ratio*video.duration;updateTimeline();
showReadout(fmt(video.currentTime)+' / '+fmt(video.duration));
showChrome(true);setFocus(this);});
function trackMenu(kind){var p=document.getElementById('trackPanel');p.classList.remove('hidden');showChrome(true);
var html='';
if(kind==='subs'){var tracks=video.textTracks||[];
html+='<button class="focusable" data-tr="-1">'+esc(t('off'))+'</button>';html+='<button class="focusable" data-ext-search="1">'+esc(t('searchSubs'))+'</button>';
for(var i=0;i<tracks.length;i++)html+='<button class="focusable" data-tr="'+i+'">'+esc(tracks[i].label||tracks[i].language||('Track '+(i+1)))+(tracks[i].mode==='showing'?' ●':'')+'</button>';
if(!tracks.length)html+='<p class="small">'+esc(t('noTracks'))+'</p>';}
else{var at=video.audioTracks||[];
for(var j=0;j<at.length;j++)html+='<button class="focusable" data-au="'+j+'">'+esc(at[j].label||at[j].language||('Audio '+(j+1)))+(at[j].enabled?' ●':'')+'</button>';
if(!at.length)html+='<p class="small">'+esc(t('noTracks'))+'</p>';}
p.innerHTML=html;
Array.prototype.forEach.call(p.querySelectorAll('button'),function(b){b.onclick=function(){if(b.dataset.extSearch!==undefined){searchExternalSubs();return;}
if(b.dataset.tr!==undefined){var idx=+b.dataset.tr;for(var i=0;i<video.textTracks.length;i++)video.textTracks[i].mode=(i===idx?'showing':'disabled');}
if(b.dataset.au!==undefined){var a=+b.dataset.au;for(var j=0;j<video.audioTracks.length;j++)video.audioTracks[j].enabled=(j===a);}
hideChrome();};});
var first=p.querySelector('button');if(first)setFocus(first);}

/* ---- Relay features (phone QR add / TMDB enrich / external subtitles) ----
   Worker contract: POST /relay/session, GET /relay/poll (once-only payload),
   GET /tmdb/search + /tmdb/details, GET /subs/search + /subs/download (VTT).
   Plain fetch on purpose: never the WAF-gentle xtFetch queue (that is only
   for the user's playlist servers). Subtitles are user-chosen only: nothing
   is searched, downloaded or applied automatically. */
var RELAY_BASE='https://iptv-activation.ehab2000eg.workers.dev';
Object.assign(STR.ar,{addPhone:'📱 الإضافة من الهاتف (QR)',scanPhone:'امسح الرمز بهاتفك وأدخل بيانات قائمتك هناك',phoneCode:'الكود',phoneWait:'بانتظار الإرسال من الهاتف…',phoneExpired:'انتهت الجلسة، اضغط الزر مرة أخرى',searchSubs:'🔎 بحث عن ترجمة خارجية',subNone:'لا توجد ترجمات لهذا العنوان',subApplied:'تم تطبيق الترجمة'});
Object.assign(STR.en,{addPhone:'📱 Add from phone (QR)',scanPhone:'Scan the code with your phone and enter your playlist details there',phoneCode:'Code',phoneWait:'Waiting for your phone…',phoneExpired:'Session expired, press the button again',searchSubs:'🔎 Search external subtitles',subNone:'No subtitles found for this title',subApplied:'Subtitle applied'});
function relayFetch(path,opts,timeoutMs){
var timeout=new Promise(function(_,reject){setTimeout(function(){reject(new Error('timeout'));},timeoutMs||15000);});
return Promise.race([fetch(RELAY_BASE+path,opts),timeout]).then(function(r){
if(!r.ok)throw new Error('http '+r.status);return r;});}
function relayJson(path,opts){return relayFetch(path,opts).then(function(r){return r.json();});}
function cleanTitle(name){return String(name||'').replace(/[\[\(].*?[\]\)]/g,' ')
.replace(/\b(1080p|720p|480p|2160p|4k|uhd|fhd|hd|web-dl|bluray|x264|x265|hevc)\b/gi,' ')
.replace(/\s+/g,' ').trim();}
/* (a) Add from phone (QR): session -> QR + code -> poll 3s, max 10 min.
   Polling stops on Back, on any screen change (show/goBack/renderPlaylists
   hooks) and when the box leaves the DOM. Payload is once-only server-side. */
var relayPoll={timer:null,deadline:0,gen:0};
function stopRelayPoll(){relayPoll.gen++;
if(relayPoll.timer){clearInterval(relayPoll.timer);relayPoll.timer=null;}}
function relayPhoneHtml(){return '<h2>'+esc(t('addPhone'))+'</h2>'+
'<div class="row"><button class="focusable btn" id="relayPhoneBtn">'+esc(t('addPhone'))+'</button></div>'+
'<div id="relayPhoneBox"></div>';}
function bindRelayPhone(){var b=document.getElementById('relayPhoneBtn');
if(b)b.onclick=startRelayPhone;}
function startRelayPhone(){stopRelayPoll();var gen=relayPoll.gen;
var box=document.getElementById('relayPhoneBox');
if(box)box.innerHTML='<p class="small">'+esc(t('loading'))+'</p>';
relayJson('/relay/session',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'})
.then(function(s){if(gen!==relayPoll.gen)return;
box=document.getElementById('relayPhoneBox');if(!box||!s||!s.code)return;
var url=s.url||(RELAY_BASE+'/relay/?code='+encodeURIComponent(s.code));
var qr='';try{qr=QrCode.svg(url,240);}catch(e){}
box.innerHTML='<p class="small">'+esc(t('scanPhone'))+'</p>'+
(qr?'<div style="background:#fff;display:inline-block;padding:12px;line-height:0">'+qr+'</div>'
:'<p class="small">'+esc(url)+'</p>')+
'<p class="small">'+esc(t('phoneCode'))+': <b>'+esc(s.code)+'</b></p>'+
'<p class="small" id="relayPhoneStatus">'+esc(t('phoneWait'))+'</p>';
relayPoll.deadline=Date.now()+Math.min((s.expires_in||600)*1000,600000);
relayPoll.timer=setInterval(function(){pollRelay(s,gen);},3000);})
.catch(function(){if(gen!==relayPoll.gen)return;
var b2=document.getElementById('relayPhoneBox');
if(b2)b2.innerHTML='<p class="small">'+esc(t('err'))+'</p>';});}
function pollRelay(s,gen){if(gen!==relayPoll.gen)return;
if(Date.now()>relayPoll.deadline||!document.getElementById('relayPhoneBox')){
stopRelayPoll();var st=document.getElementById('relayPhoneStatus');
if(st)st.textContent=t('phoneExpired');return;}
relayFetch('/relay/poll?code='+encodeURIComponent(s.code)+'&token='+encodeURIComponent(s.token||''),null,10000)
.then(function(r){return r.json();}).then(function(r){
if(gen!==relayPoll.gen||!r||!r.ready||!r.payload)return;
stopRelayPoll();applyRelayPayload(r.payload);}).catch(function(){});}
function applyRelayPayload(p){
if(p&&p.type==='xtream'&&p.host&&p.user){
addPlaylist({type:'xtream',name:p.name||p.host,
host:normalizeUrl(p.host).replace(/\/+$/,''),user:p.user,pass:p.pass||''});}
else if(p&&p.type==='m3u'&&p.url){var u=normalizeUrl(p.url);
var xt=(typeof xtreamFromLink==='function')?xtreamFromLink(u):null;
if(xt){xt.name=p.name||xt.host;addPlaylist(xt);}
else addPlaylist({type:'m3u',name:p.name||'M3U',url:u});}
else toast(t('err'));}
/* (b) TMDB enrich of the detail screen: fills only what is missing
   (story / cast with photos / poster / backdrop). Any failure is silent
   and the existing Wikipedia story fallback still runs. */
var enrichToken=0;
function tmdbImg(p,size){if(!p)return '';
return /^https?:\/\//i.test(p)?p:'https://image.tmdb.org/t/p/'+size+p;}
function wikiFallback(it,tok){if(it.plot)return;
wikiSummary(it.name).then(function(s){if(tok!==enrichToken)return;
var e=document.getElementById('dPlot');if(e)e.textContent=s||'—';});}
function enrichDetail(it){var tok=++enrichToken;
if(!it||(it.kind!=='movie'&&it.kind!=='series')){wikiFallback(it,tok);return;}
if(it.plot&&it.cast&&it.img)return;
var type=it.kind==='series'?'tv':'movie',q=cleanTitle(it.name);
if(!q){wikiFallback(it,tok);return;}
relayJson('/tmdb/search?q='+encodeURIComponent(q)+'&type='+type+'&lang='+encodeURIComponent(lang))
.then(function(r){var res=(r&&r.results)||(Array.isArray(r)?r:[]);
if(!res.length||res[0].id==null)throw new Error('no-match');
return relayJson('/tmdb/details?type='+type+'&id='+encodeURIComponent(res[0].id)+'&lang='+encodeURIComponent(lang));})
.then(function(d){if(tok!==enrichToken||!d)return;
applyTmdb(it,d);
if(!it.plot&&!d.overview)wikiFallback(it,tok);})
.catch(function(){if(tok===enrichToken)wikiFallback(it,tok);});}
function applyTmdb(it,d){
var plot=document.getElementById('dPlot');
if(plot&&!it.plot&&d.overview)plot.textContent=d.overview;
var poster=content.querySelector('.detail .poster');
if(poster&&!it.img&&d.poster_path)poster.src=tmdbImg(d.poster_path,'w500');
var detail=content.querySelector('.detail');
if(detail&&d.backdrop_path){var bg=tmdbImg(d.backdrop_path,'w780');
if(/^https:\/\//.test(bg)){detail.style.backgroundImage=
'linear-gradient(rgba(10,12,20,.88),rgba(10,12,20,.88)),url("'+bg+'")';
detail.style.backgroundSize='cover';detail.style.backgroundPosition='center';}}
var cast=(d.credits&&d.credits.cast)||[];
if(it.cast||!cast.length)return;
var eps=document.getElementById('dEps');if(!eps||!eps.parentNode)return;
var div=document.createElement('div');
div.innerHTML='<h2>'+esc(t('cast'))+'</h2><div class="row">'+
cast.slice(0,12).map(function(c){if(!c||!c.name)return '';
var ph=c.profile_path?'<img src="'+esc(tmdbImg(c.profile_path,'w185'))+'" style="width:44px;height:44px;object-fit:cover;border-radius:50%;vertical-align:middle" onerror="this.style.display=\'none\'"> ':'';
return '<button class="focusable btn" data-actor="'+esc(c.name)+'">'+ph+esc(c.name)+
(c.character?' <span class="small">('+esc(c.character)+')</span>':'')+'</button>';}).join('')+'</div>';
eps.parentNode.insertBefore(div,eps);
Array.prototype.forEach.call(div.querySelectorAll('[data-actor]'),function(b){
b.onclick=function(){if(typeof openActor==='function')openActor(b.dataset.actor);
else{state.searchQuery=b.dataset.actor;show('search');}};});}
/* (c) External subtitles: searched/downloaded/applied ONLY when the user
   picks them in the player subtitles menu. Never stored, so a relay
   subtitle is never auto-applied on a later play. */
function clearExtTracks(){try{
Array.prototype.forEach.call(video.querySelectorAll('track[data-ext]'),function(x){
if(x.dataset.blobUrl){try{URL.revokeObjectURL(x.dataset.blobUrl);}catch(e){}}
x.remove();});}catch(e){}}
function applyVttText(vtt,subLang,label){
if(!/^WEBVTT/.test(String(vtt).trim()))
vtt='WEBVTT\n\n'+String(vtt).replace(/\r+/g,'').replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g,'$1.$2');
var url=URL.createObjectURL(new Blob([vtt],{type:'text/vtt'}));
if(typeof applyExtSub==='function'){applyExtSub(url);return;}
clearExtTracks();
var tr=document.createElement('track');tr.kind='subtitles';
tr.label=label||'External';tr.srclang=subLang||lang;tr.src=url;
tr.default=true;tr.dataset.ext='1';tr.dataset.blobUrl=url;
video.appendChild(tr);
setTimeout(function(){for(var i=0;i<video.textTracks.length;i++)
video.textTracks[i].mode=(i===video.textTracks.length-1?'showing':'disabled');},400);}
function subPanel(html){var p=document.getElementById('trackPanel');
p.classList.remove('hidden');showChrome(true);p.innerHTML=html;
clearTimeout(chromeTimer);chromeTimer=setTimeout(hideChrome,30000);return p;}
function searchExternalSubs(){var item=curItem;
var q=cleanTitle(String(item?item.name:'').replace(/\s+S\d+E\d+.*$/i,''));
subPanel('<p class="small">'+esc(t('loading'))+'</p>');
if(!q){subPanel('<p class="small">'+esc(t('subNone'))+'</p>');return;}
relayJson('/subs/search?q='+encodeURIComponent(q)+'&lang='+encodeURIComponent(lang))
.then(function(r){if(curItem!==item)return;
var res=(r&&r.results)||[];
if(!res.length){subPanel('<p class="small">'+esc(t('subNone'))+'</p>');return;}
var p=subPanel(res.slice(0,20).map(function(s,i){
return '<button class="focusable" data-sub-i="'+i+'">'+
esc(s.title||('Subtitle '+(i+1)))+(s.lang?' ('+esc(s.lang)+')':'')+'</button>';}).join(''));
Array.prototype.forEach.call(p.querySelectorAll('button'),function(b){
b.onclick=function(){downloadExternalSub(res[+b.dataset.subI],item);};});
var first=p.querySelector('button');if(first)setFocus(first);})
.catch(function(){if(curItem===item)
subPanel('<p class="small">'+esc(t('err'))+'</p>');});}
function downloadExternalSub(s,item){if(!s||!s.download_url)return;
subPanel('<p class="small">'+esc(t('loading'))+'</p>');
relayFetch(s.download_url.indexOf('/subs/download')>=0?s.download_url.replace(/^https?:\/\/[^/]+/,''):'/subs/download?url='+encodeURIComponent(s.download_url))
.then(function(r){return r.text();}).then(function(vtt){
if(curItem!==item)return;
if(!vtt||vtt.indexOf('-->')<0)throw new Error('bad-vtt');
applyVttText(vtt,s.lang,s.title);
hideChrome();toast('✓ '+t('subApplied'));})
.catch(function(){if(curItem===item)
subPanel('<p class="small">'+esc(t('err'))+'</p>');});}

/* ---- Matches (TheSportsDB free demo key) ---- */
var LEAGUES=[{id:4829,ar:'الدوري المصري',en:'Egyptian Premier League'},{id:4668,ar:'الدوري السعودي',en:'Saudi Pro League'},
{id:4720,ar:'دوري أبطال أفريقيا',en:'CAF Champions League'},{id:5057,ar:'الكونفدرالية الأفريقية',en:'CAF Confederation Cup'},
{id:4719,ar:'دوري أبطال آسيا',en:'AFC Champions League Elite'},{id:4328,ar:'الدوري الإنجليزي',en:'Premier League'},
{id:4335,ar:'الدوري الإسباني',en:'La Liga'},{id:4332,ar:'الدوري الإيطالي',en:'Serie A'},
{id:4331,ar:'الدوري الألماني',en:'Bundesliga'},{id:4334,ar:'الدوري الفرنسي',en:'Ligue 1'},
{id:4480,ar:'دوري أبطال أوروبا',en:'UEFA Champions League'},{id:4481,ar:'الدوري الأوروبي',en:'UEFA Europa League'},
{id:4337,ar:'الدوري الهولندي',en:'Eredivisie'},{id:4344,ar:'الدوري البرتغالي',en:'Primeira Liga'},
{id:4346,ar:'الدوري الأمريكي',en:'MLS'}];
function renderMatches(){content.innerHTML='<h1>'+esc(t('matches'))+'</h1><div class="row scrollRow">'+
LEAGUES.map(function(l,i){return '<button class="focusable cat" data-lg="'+i+'">'+esc(lang==='ar'&&l.ar?l.ar:l.en)+'</button>';}).join('')+
'</div><div id="mWrap" style="margin-top:24px"></div>';
Array.prototype.forEach.call(content.querySelectorAll('[data-lg]'),function(b){b.onclick=function(){loadMatches(LEAGUES[+b.dataset.lg]);};});
firstFocus();loadMatches(LEAGUES[0]);}
function loadMatches(lg){var w=document.getElementById('mWrap');w.innerHTML='<p class="small">'+esc(t('loading'))+'</p>';
fetchJson('https://www.thesportsdb.com/api/v1/json/123/eventsnextleague.php?id='+lg.id).then(function(r){
var ev=(r&&r.events)||[];
w.innerHTML=ev.length?ev.slice(0,15).map(function(e){
return '<div class="match"><span>'+esc(e.strHomeTeam)+' × '+esc(e.strAwayTeam)+'</span><span>'+esc(e.dateEvent||'')+' '+esc((e.strTime||'').slice(0,5))+'</span></div>';}).join('')
:'<p class="small">'+esc(t('empty'))+'</p>';}).catch(function(){w.innerHTML='<p class="small">'+esc(t('err'))+'</p>';});}
/* Minimal QR encoder (byte mode, EC level M, versions 1-6, <=108 bytes).
   Self-contained port of the Android app's QrCode.kt — no external calls,
   so Device IDs in payment URLs never leave the page. */
var QrCode=(function(){
var TABLE={1:[26,10,1],2:[44,16,1],3:[70,26,1],4:[100,18,2],5:[134,24,2],6:[172,16,4]};
var ALIGN={1:[],2:[6,18],3:[6,22],4:[6,26],5:[6,30],6:[6,34]};
var REMAINDER={1:0,2:7,3:7,4:7,5:7,6:7};
function dataCapacity(v){var t=TABLE[v];return t[0]-t[1]*t[2];}
var EXP=new Array(512),LOG=new Array(256);
(function(){var x=1;for(var i=0;i<255;i++){EXP[i]=x;LOG[x]=i;x<<=1;if(x&0x100)x^=0x11D;}for(var j=255;j<512;j++)EXP[j]=EXP[j-255];})();
function gfMul(a,b){return(a===0||b===0)?0:EXP[LOG[a]+LOG[b]];}
function encodeData(bytes,version){
  var capacityBits=dataCapacity(version)*8,bits=[];
  function push(v,len){for(var i=len-1;i>=0;i--)bits.push((v>>>i)&1);}
  push(4,4);push(bytes.length,8);
  bytes.forEach(function(b){push(b&0xFF,8);});
  var term=Math.min(4,capacityBits-bits.length);
  for(var i=0;i<term;i++)bits.push(0);
  while(bits.length%8!==0)bits.push(0);
  var pad=0xEC;
  while(bits.length<capacityBits){push(pad,8);pad^=0xEC^0x11;}
  var out=[];
  for(var k=0;k<bits.length/8;k++){var v=0;for(var j=0;j<8;j++)v=(v<<1)|bits[k*8+j];out.push(v);}
  return out;
}
function rsGenerator(degree){
  var poly=[1];
  for(var i=0;i<degree;i++){
    var next=new Array(poly.length+1).fill(0);
    for(var j=0;j<poly.length;j++){next[j]^=gfMul(poly[j],EXP[i]);next[j+1]^=poly[j];}
    poly=next;
  }
  return poly;
}
function rsRemainder(data,gen){
  var degree=gen.length-1,result=new Array(degree).fill(0);
  data.forEach(function(b){
    var factor=b^result[0];
    result=result.slice(1);result.push(0);
    for(var i=0;i<degree;i++)result[i]^=gfMul(gen[degree-1-i],factor);
  });
  return result;
}
function addEccAndInterleave(data,version){
  var t=TABLE[version],total=t[0],ecPerBlock=t[1],blocks=t[2];
  var dataTotal=dataCapacity(version);
  var shortBlock=Math.floor(dataTotal/blocks),longBlocks=dataTotal%blocks;
  var gen=rsGenerator(ecPerBlock),dataBlocks=[],ecBlocks=[],offset=0;
  for(var i=0;i<blocks;i++){
    var len=shortBlock+(i>=blocks-longBlocks?1:0);
    var block=data.slice(offset,offset+len);offset+=len;
    dataBlocks.push(block);ecBlocks.push(rsRemainder(block,gen));
  }
  var out=[],maxLen=Math.max.apply(null,dataBlocks.map(function(b){return b.length;}));
  for(var a=0;a<maxLen;a++)dataBlocks.forEach(function(b){if(a<b.length)out.push(b[a]);});
  for(var c=0;c<ecPerBlock;c++)ecBlocks.forEach(function(b){out.push(b[c]);});
  while(out.length<total)out.push(0);
  return out;
}
function maskBit(mask,x,y){
  switch(mask){
    case 0:return(x+y)%2===0;
    case 1:return y%2===0;
    case 2:return x%3===0;
    case 3:return(x+y)%3===0;
    case 4:return(Math.floor(x/3)+Math.floor(y/2))%2===0;
    case 5:return(x*y)%2+(x*y)%3===0;
    case 6:return((x*y)%2+(x*y)%3)%2===0;
    default:return((x+y)%2+(x*y)%3)%2===0;
  }
}
function draw(version,codewords,mask){
  var size=version*4+17,m=[],reserved=[],y,x;
  for(y=0;y<size;y++){m.push(new Array(size).fill(false));reserved.push(new Array(size).fill(false));}
  function set(px,py,dark){if(px>=0&&px<size&&py>=0&&py<size){m[py][px]=dark;reserved[py][px]=true;}}
  function finder(cx,cy){
    for(var dy=-4;dy<=4;dy++)for(var dx=-4;dx<=4;dx++){
      var dist=Math.max(Math.abs(dx),Math.abs(dy));
      set(cx+dx,cy+dy,dist!==2&&dist!==4);
    }
  }
  finder(3,3);finder(size-4,3);finder(3,size-4);
  for(var i=0;i<size;i++){
    if(!reserved[6][i])set(i,6,i%2===0);
    if(!reserved[i][6])set(6,i,i%2===0);
  }
  ALIGN[version].forEach(function(cy){ALIGN[version].forEach(function(cx){
    if(reserved[cy][cx])return;
    for(var dy=-2;dy<=2;dy++)for(var dx=-2;dx<=2;dx++)
      set(cx+dx,cy+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1);
  });});
  for(var a=0;a<=8;a++){if(a!==6){reserved[8][a]=true;reserved[a][8]=true;}}
  for(var b=0;b<8;b++){reserved[8][size-1-b]=true;reserved[size-1-b][8]=true;}
  set(8,size-8,true);
  var bitIndex=0,upward=true,col=size-1;
  while(col>=1){
    if(col===6)col--;
    var rows=[];
    if(upward){for(y=size-1;y>=0;y--)rows.push(y);}else{for(y=0;y<size;y++)rows.push(y);}
    for(var ri=0;ri<rows.length;ri++){
      var yy=rows[ri];
      for(var dx=0;dx<=1;dx++){
        var xx=col-dx;
        if(reserved[yy][xx])continue;
        var dark=false;
        if(bitIndex<codewords.length*8)
          dark=((codewords[Math.floor(bitIndex/8)]>>>(7-bitIndex%8))&1)===1;
        bitIndex++;
        if(maskBit(mask,xx,yy))dark=!dark;
        m[yy][xx]=dark;
      }
    }
    upward=!upward;col-=2;
  }
  var formatData=mask,rem=formatData;
  for(var r=0;r<10;r++)rem=(rem<<1)^((rem>>>9)!==0?0x537:0);
  var formatBits=((formatData<<10)|rem)^0x5412;
  function fbit(i){return((formatBits>>>i)&1)===1;}
  for(var f=0;f<=5;f++)m[f][8]=fbit(f);
  m[7][8]=fbit(6);m[8][8]=fbit(7);m[8][7]=fbit(8);
  for(var g=9;g<=14;g++)m[8][14-g]=fbit(g);
  for(var h=0;h<=7;h++)m[8][size-1-h]=fbit(h);
  for(var k=8;k<=14;k++)m[size-15+k][8]=fbit(k);
  m[size-8][8]=true;
  return m;
}
function penalty(m){
  var size=m.length,score=0;
  function runs(line){
    var run=1;
    for(var i=1;i<size;i++){
      if(line[i]===line[i-1])run++;
      else{if(run>=5)score+=run-2;run=1;}
    }
    if(run>=5)score+=run-2;
  }
  for(var y=0;y<size;y++){
    runs(m[y]);
    var col=[];for(var yy=0;yy<size;yy++)col.push(m[yy][y]);
    runs(col);
  }
  for(var a=0;a<size-1;a++)for(var b=0;b<size-1;b++){
    var c=m[a][b];
    if(c===m[a][b+1]&&c===m[a+1][b]&&c===m[a+1][b+1])score+=3;
  }
  var dark=0;
  m.forEach(function(row){row.forEach(function(cell){if(cell)dark++;});});
  var percent=Math.floor(dark*100/(size*size));
  score+=Math.floor(Math.abs(percent-50)/5)*10;
  return score;
}
function matrix(text){
  var bytes=Array.from(new TextEncoder().encode(text));
  var version=0;
  for(var v=1;v<=6;v++){if(12+bytes.length*8<=dataCapacity(v)*8){version=v;break;}}
  if(!version)return null;
  var codewords=addEccAndInterleave(encodeData(bytes,version),version);
  var best=null,bestPenalty=Infinity;
  for(var mask=0;mask<8;mask++){
    var m=draw(version,codewords,mask),p=penalty(m);
    if(p<bestPenalty){bestPenalty=p;best=m;}
  }
  return best;
}
/* Render as inline SVG string with quiet zone; sizePx = width/height. */
function svg(text,sizePx){
  var m=matrix(text);if(!m)return "";
  var n=m.length,quiet=4,total=n+quiet*2,path="";
  for(var y=0;y<n;y++)for(var x=0;x<n;x++)
    if(m[y][x])path+="M"+(x+quiet)+" "+(y+quiet)+"h1v1h-1z";
  return '<svg xmlns="http://www.w3.org/2000/svg" width="'+sizePx+'" height="'+sizePx+
    '" viewBox="0 0 '+total+" "+total+'" role="img" aria-label="QR code">'+
    '<rect width="'+total+'" height="'+total+'" fill="#fff"/>'+
    '<path d="'+path+'" fill="#000"/></svg>';
}
return{matrix:matrix,svg:svg};
})();

/* Pay-by-card QR (Ehab 2026-12-23): Whop checkout loads very slowly in TV
   browsers; scan with the phone and pay there. Payload is the same Worker
   checkout URL the buy button opens, with this device's ID. */
function renderPayQr(){
var box=document.getElementById('payQr');if(!box)return;
var label=document.getElementById('payQrLabel');
if(label)label.textContent=lang==='ar'?'📱 امسح بالموبايل وادفع بالبطاقة من هناك':'📱 Scan with your phone and pay by card there';
box.innerHTML=QrCode.svg('https://iptv-activation.ehab2000eg.workers.dev/checkout?region='+checkoutRegion()+'&device_id='+encodeURIComponent(deviceId()),240);
}
/* ---- Settings / activation ---- */
function renderSettings(){content.innerHTML='<h1>'+esc(t('settings'))+'</h1>'+
'<div class="row"><label>'+esc(t('lang'))+'</label><select id="langSel" class="focusable">'+LANGS.map(function(L){return '<option value="'+L[0]+'"'+(L[0]===lang?' selected':'')+'>'+L[1]+'</option>';}).join('')+'</select></div>'+
'<h2>'+esc(t('activate'))+'</h2><p class="small">'+esc(t('device'))+': <b>'+esc(deviceId())+'</b></p><p class="small" id="priceLine"></p>'+
'<p class="small">'+esc(isActivated()?t('activated'):(trialDaysLeft()>0?t('trial')(trialDaysLeft()):t('expired')))+'</p>'+
'<label>'+esc(t('code'))+'</label><input id="actCode" class="focusable" placeholder="XXXX-XXXX-XXXX">'+
'<div class="row"><button class="focusable btn" id="actBtn">'+esc(t('activate'))+'</button><button class="focusable btn" id="buyBtn"></button></div><div id="otherPayBox"></div>'+
'<div style="display:flex;gap:60px;justify-content:center"><div style="text-align:center"><p class="small" id="payQrLabel"></p><div id="payQr"></div></div><div style="text-align:center"><p class="small">Telegram @IPTVProMaxSupportBot</p><div id="tgQr"></div></div></div>'+
'<h2>'+esc(t('support'))+'</h2><p class="small">Telegram: @IPTVProMaxSupportBot (t.me/IPTVProMaxSupportBot)</p>'+
'<p class="small">'+esc(t('legal'))+'</p><p class="small">IPTV Pro Max v1.0.9</p>';
document.getElementById('langSel').onchange=function(e){lang=e.target.value;LS.set('lang',lang);applyLang();show('settings');};var buy=document.getElementById('buyBtn');if(buy)buy.onclick=function(){detectCountry().then(function(){window.open('https://iptv-activation.ehab2000eg.workers.dev/checkout?region='+checkoutRegion()+'&device_id='+encodeURIComponent(deviceId()),'_blank');});};
document.getElementById('actBtn').onclick=function(){verifyCode(val('actCode')).then(function(ok){
if(ok){LS.set('activated',true);toast('✓ '+t('activated'));renderMenu();show('home');}else toast(t('err'));});};
var tg=document.getElementById('tgQr');if(tg)tg.innerHTML=QrCode.svg('https://t.me/IPTVProMaxSupportBot',240);
refreshPricingUI();detectCountry();firstFocus();}
function priceLine(el){if(el)el.textContent=lang==='ar'?'التفعيل مدى الحياة بالبطاقة (Visa): 1 دولار داخل مصر و3 دولار خارج مصر — تجربة مجانية 7 أيام. طرق دفع أخرى عبر تيليجرام @IPTVProMaxSupportBot':'Lifetime activation by card (Visa): $1 in Egypt, $3 elsewhere — 7-day free trial. Other payment methods via Telegram @IPTVProMaxSupportBot';}
function refreshPricingUI(){priceLine(document.getElementById('priceLine'));renderPayQr();
var buy=document.getElementById('buyBtn');if(buy)buy.textContent='$'+priceUsd()+' — '+(lang==='ar'?'ادفع بالبطاقة':'Pay by card');
var box=document.getElementById('otherPayBox');if(!box)return;
var ar=lang==='ar';
box.innerHTML='<p class="small">'+(ar?'الدفع بالبطاقة (Visa) هو الطريقة داخل التطبيق. أي طريقة دفع أخرى تُرتَّب عبر تيليجرام فقط: @IPTVProMaxSupportBot (t.me/IPTVProMaxSupportBot) — ابعت رقم جهازك ('+esc(deviceId())+').'
:'Card (Visa) payment is the in-app method. Any other payment method is arranged via Telegram only: @IPTVProMaxSupportBot (t.me/IPTVProMaxSupportBot) — send your Device ID ('+esc(deviceId())+').')+'</p>';}
function renderPaywall(){content.innerHTML='<h1>'+esc(t('expired'))+'</h1><p class="small">'+esc(t('device'))+': <b>'+esc(deviceId())+'</b></p><p class="small" id="priceLine"></p>'+
'<div class="row"><button class="focusable btn" id="buyBtn"></button><button class="focusable btn" id="pwBtn">'+esc(t('activate'))+'</button></div><div id="otherPayBox"></div>'+
'<div style="display:flex;gap:60px;justify-content:center;margin-top:20px">'+
'<div style="text-align:center"><p class="small" id="payQrLabel"></p><div id="payQr"></div></div>'+
'<div style="text-align:center"><p class="small">Telegram @IPTVProMaxSupportBot</p><div id="tgQr"></div></div></div>';
var tg=document.getElementById('tgQr');if(tg)tg.innerHTML=QrCode.svg('https://t.me/IPTVProMaxSupportBot',240);
var buy=document.getElementById('buyBtn');
if(buy)buy.onclick=function(){detectCountry().then(function(){window.open('https://iptv-activation.ehab2000eg.workers.dev/checkout?region='+checkoutRegion()+'&device_id='+encodeURIComponent(deviceId()),'_blank');});};
refreshPricingUI();detectCountry();document.getElementById('pwBtn').onclick=function(){show('settings');};firstFocus();}
var CHARSET='0123456789ABCDEFGHJKMNPQRSTVWXYZ';
function verifyCode(code){var raw=String(code||'').toUpperCase().replace(/[^0-9A-Z]/g,'');
if(raw.length!==12)return Promise.resolve(false);
var serial=raw.slice(0,8),check=raw.slice(8);
function mac(binding){var msg=new TextEncoder().encode('IPTVPROMAX|'+serial+'|'+binding);
return crypto.subtle.importKey('raw',_secret(),{name:'HMAC',hash:'SHA-256'},false,['sign'])
.then(function(key){return crypto.subtle.sign('HMAC',key,msg);})
.then(function(sig){var b=new Uint8Array(sig),s='';for(var i=0;i<4;i++)s+=CHARSET[b[i]%32];return s===check;});}
return mac('ANY').then(function(ok){return ok||mac(deviceId().replace('-',''));}).catch(function(){return false;});}
function applyLang(){document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';renderMenu();}

/* VIDAA: poll activation server so card payment activates without typing code */
function pollActivation(){if(isActivated())return;
fetch('https://iptv-activation.ehab2000eg.workers.dev/activation/status?device_id='+encodeURIComponent(deviceId()))
.then(function(r){return r.json();}).then(function(j){
if(j&&j.activated&&j.code){verifyCode(j.code).then(function(ok){if(ok){LS.set('activated',true);toast('✓ '+t('activated'));renderMenu();show(state.screen||'home');}});}
}).catch(function(){});}
setInterval(pollActivation,30000);setTimeout(pollActivation,3000);

ensurePlaylistIds();applyLang();show('home');detectCountry();scheduleRecentRefresh();
