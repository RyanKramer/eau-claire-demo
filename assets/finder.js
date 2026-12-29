/* Services finder - filters a list of real City of Eau Claire service links */
(function(){
  'use strict';
  var SERVICES = [
    {t:'Pay a city bill or utility bill', c:'Bills and payments', d:'Make online payments through the city payment portal.', u:'https://eauclairewi.munisselfservice.com/citizens/default.aspx', k:'pay payment bill utility water sewer tax'},
    {t:'Utility billing', c:'Bills and payments', d:'Billing questions, account information, and payment options.', u:'https://www.eauclairewi.gov/200', k:'utility water bill account'},
    {t:'Report a problem with SeeClickFix', c:'Report a problem', d:'Report potholes, sidewalk concerns, street lights, and other issues.', u:'https://www.eauclairewi.gov/203/', k:'report problem pothole sidewalk street light seeclickfix issue complaint snow'},
    {t:'Parking', c:'Parking and streets', d:'Downtown parking, permits, and parking information.', u:'https://www.eauclairewi.gov/625', k:'parking downtown permit meter'},
    {t:'Find a city contact', c:'City government', d:'Staff directory for city departments and offices.', u:'https://www.eauclairewi.gov/Directory', k:'contact directory phone staff email department'},
    {t:'Accessibility and ADA information', c:'Accessibility', d:'ADA notice, the ADA Coordinator, and the grievance procedure.', u:'https://www.eauclairewi.gov/461/ADA---Americans-with-Disabilities-Act-In', k:'ada accessibility disability accommodation interpreter coordinator grievance'},
    {t:'Specialized recreation', c:'Parks and recreation', d:'Programs for youth and adults with varying abilities, including adaptive swim lessons.', u:'https://www.eauclairewi.gov/519', k:'specialized recreation disability adaptive swim inclusion par-te-rec camp'},
    {t:'City jobs', c:'City government', d:'Current job openings with the City of Eau Claire.', u:'https://www.eauclairewi.gov/462/Job-Openings', k:'jobs employment careers openings work'},
    {t:'Permits and inspections', c:'Building and business', d:'Building permits and inspection information.', u:'https://www.eauclairewi.gov/603/Inspections', k:'permit inspection building construction'},
    {t:'Residential decks', c:'Building and business', d:'Requirements for building a residential deck.', u:'https://www.eauclairewi.gov/609/Residential-Decks', k:'deck permit residential'},
    {t:'Sheds and accessory dwelling units', c:'Building and business', d:'Rules for sheds and accessory dwelling units.', u:'https://www.eauclairewi.gov/608/Residential-Accessory-Buildings', k:'shed accessory dwelling unit adu building'},
    {t:'Short-term rentals', c:'Building and business', d:'Short-term rental requirements.', u:'https://www.eauclairewi.gov/665/Short-Term-Rentals', k:'short term rental airbnb vacation'},
    {t:'Zoning', c:'Building and business', d:'Land development ordinances and zoning information.', u:'https://www.eauclairewi.gov/650/Land-Development-Ordinances', k:'zoning ordinance land development'},
    {t:'Planning applications', c:'Building and business', d:'Applications handled by the Planning Division.', u:'https://www.eauclairewi.gov/629/Applications---Planning-Division', k:'planning application zoning variance'},
    {t:'Licenses for businesses and individuals', c:'Building and business', d:'Bartender, alcohol, food, taxi, and other licenses.', u:'https://www.eauclairewi.gov/617', k:'license licensing bartender alcohol food truck restaurant taxi tobacco'},
    {t:'Building and business overview', c:'Building and business', d:'City services for building, permits, and business.', u:'https://www.eauclairewi.gov/31/Building-Business', k:'building business permits'},
    {t:'Economic development', c:'Building and business', d:'Economic development programs and information.', u:'https://www.eauclairewi.gov/35/Economic-Development', k:'economic development business grants'},
    {t:'Engineering', c:'Parking and streets', d:'Street construction, engineering permits, and reporting street concerns.', u:'https://www.eauclairewi.gov/333/Engineering', k:'engineering street construction road sidewalk traffic signal'},
    {t:'Live and play in Eau Claire', c:'Parks and recreation', d:'Parks, recreation programs, and things to do.', u:'https://www.eauclairewi.gov/9/Live-Play', k:'live play parks recreation fun'},
    {t:'Activity guide: Prime Times', c:'Parks and recreation', d:'The city recreation activity guide.', u:'https://www.eauclairewi.gov/504', k:'activity guide prime times recreation classes programs'},
    {t:'Register for an activity', c:'Parks and recreation', d:'Online registration for recreation activities.', u:'https://anc.apm.activecommunities.com/eauclaire/activity/search?onlineSiteId=0&locale=en-US&activity_select_param=2&drop_in=0&viewMode=list', k:'register registration activity recreation classes sign up'},
    {t:'Drop-in activities and E.C. Rec Pass', c:'Parks and recreation', d:'Open skate, drop-in activities, and the E.C. Rec Pass.', u:'https://www.eauclairewi.gov/508', k:'drop-in open skate hobbs rec pass skating swim'},
    {t:'Recreation scholarships', c:'Parks and recreation', d:'Financial help for recreation programs.', u:'https://www.eauclairewi.gov/518', k:'scholarship recreation financial assistance'},
    {t:'Parks, Forestry and Cemetery Division', c:'Parks and recreation', d:'Parks, trails, trees, pavilions, and cemeteries.', u:'parks.html', k:'parks forestry cemetery trees trails pavilion rink outdoor rink dog park kayak', local:true},
    {t:'Park pavilion reservations', c:'Parks and recreation', d:'Reserve a park pavilion.', u:'https://www.eauclairewi.gov/494/Park-Pavilion-Reservations', k:'pavilion reservation rent park shelter'},
    {t:'Parks and trails', c:'Parks and recreation', d:'City parks and trail information.', u:'https://www.eauclairewi.gov/539/Parks-Trails', k:'parks trails bike walk ski'},
    {t:'Dog parks', c:'Parks and recreation', d:'Off-leash dog park locations.', u:'https://www.eauclairewi.gov/533/Dog-Parks', k:'dog parks pets'},
    {t:'Cemetery services', c:'Parks and recreation', d:'Lakeview and Forest Hill Cemeteries.', u:'https://www.eauclairewi.gov/491/Cemetery-Services', k:'cemetery burial lakeview forest hill grave'},
    {t:'Boulevard tree information', c:'Parks and recreation', d:'Trees along city streets.', u:'https://www.eauclairewi.gov/488/Boulevard-Tree-Information', k:'tree trees boulevard forestry'},
    {t:'Transit', c:'Parking and streets', d:'Eau Claire Transit bus routes, paratransit, and the Transit Tracker.', u:'https://www.eauclairewi.gov/682/Transit', k:'transit bus route paratransit transportation'},
    {t:'City government overview', c:'City government', d:'Departments, boards, commissions, and committees.', u:'https://www.eauclairewi.gov/27/Government', k:'government departments boards commissions committees'},
    {t:'City council meetings and members', c:'City government', d:'Council meeting information, agendas, and council members.', u:'https://www.eauclairewi.gov/310', k:'council meeting agenda alderman members'},
    {t:'Find your aldermanic district', c:'City government', d:'Maps of the five aldermanic districts.', u:'https://www.eauclairewi.gov/569/Aldermanic-Districts', k:'aldermanic district map council representative'},
    {t:'Contact the city council', c:'City government', d:'Send a message to the City Council.', u:'https://wi-eauclaire.civicplus.com/FormCenter/City-Council-12/Contact-City-Council-67', k:'contact council message feedback'},
    {t:'Elections and voting', c:'City government', d:'Voter registration, absentee voting, and where to vote.', u:'https://www.eauclairewi.gov/568', k:'election vote voting register absentee poll clerk'},
    {t:'City council candidate information', c:'City government', d:'Information for people running for City Council. The filing deadline is January 5, 2027.', u:'https://www.eauclairewi.gov/570', k:'candidate election run for council nomination'},
    {t:'City Clerk', c:'City government', d:'Elections, records requests, and clerk services.', u:'https://www.eauclairewi.gov/567/City-Clerk', k:'clerk records election license'},
    {t:'Public records request', c:'City government', d:'Request public records from the city.', u:'https://www.eauclairewi.gov/754/Public-Records-Request', k:'public records request foia open records'},
    {t:'Police Department', c:'Safety', d:'Police services, reporting a crime, and animal control.', u:'https://www.eauclairewi.gov/163/Police-Department', k:'police crime safety animal control'},
    {t:'Fire Department', c:'Safety', d:'Fire and rescue services, safety tips, and permits.', u:'https://www.eauclairewi.gov/370/Fire-Department', k:'fire rescue safety hydrant burn permit'},
    {t:'Utilities', c:'Bills and payments', d:'Water distribution, lead service lines, and PFAS information.', u:'https://www.eauclairewi.gov/717/Utilities', k:'utilities water lead pfas sewer'},
    {t:'Latest city news', c:'News and meetings', d:'City news and the City Manager\'s Update.', u:'news.html', k:'news update manager announcement', local:true},
    {t:'City events calendar', c:'News and meetings', d:'Public meetings and community events.', u:'https://www.eauclairewi.gov/calendar.aspx', k:'calendar events meetings schedule'},
    {t:'Library', c:'Parks and recreation', d:'L.E. Phillips Memorial Public Library.', u:'https://www.ecpubliclibrary.info/', k:'library books'}
  ];
  var form = document.getElementById('finder-form');
  if (!form) return;
  var input = document.getElementById('q');
  var list = document.getElementById('results');
  var count = document.getElementById('result-count');
  var none = document.getElementById('no-results');
  var cats = Array.prototype.slice.call(form.querySelectorAll('input[name=cat]'));

  function norm(s){ return (s || '').toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function selectedCat(){ var c = cats.filter(function(r){ return r.checked; })[0]; return c ? c.value : ''; }

  function render(announce){
    var q = norm(input.value);
    var words = q ? q.split(' ') : [];
    var cat = selectedCat();
    var matches = SERVICES.filter(function(s){
      if (cat && s.c !== cat) return false;
      var hay = norm(s.t + ' ' + s.d + ' ' + s.k + ' ' + s.c);
      return words.every(function(w){ return hay.indexOf(w) !== -1; });
    });
    list.replaceChildren();
    matches.forEach(function(s){
      var li = document.createElement('li'); li.className = 'result';
      var p0 = document.createElement('p'); p0.className = 'cat'; p0.textContent = s.c;
      var h = document.createElement('h3'); var a = document.createElement('a');
      a.href = s.u; a.textContent = s.t; h.append(a);
      var p = document.createElement('p'); p.textContent = s.d;
      li.append(p0, h, p); list.append(li);
    });
    var label = matches.length + (matches.length === 1 ? ' service' : ' services') + ' found';
    if (q) label += ' for "' + input.value.trim() + '"';
    if (cat) label += ' in ' + cat;
    count.textContent = label + '.';
    none.hidden = matches.length !== 0;
    if (announce !== false && window.history && history.replaceState) {
      var params = new URLSearchParams();
      if (input.value.trim()) params.set('q', input.value.trim());
      if (cat) params.set('cat', cat);
      var qs = params.toString();
      history.replaceState(null, '', location.pathname + (qs ? '?' + qs : ''));
    }
  }

  var params = new URLSearchParams(location.search);
  if (params.get('q')) input.value = params.get('q');
  if (params.get('cat')) cats.forEach(function(r){ if (r.value === params.get('cat')) r.checked = true; });

  form.addEventListener('submit', function(e){ e.preventDefault(); render(); });
  input.addEventListener('input', function(){ render(); });
  cats.forEach(function(r){ r.addEventListener('change', function(){ render(); }); });
  Array.prototype.forEach.call(document.querySelectorAll('[data-suggest]'), function(b){
    b.addEventListener('click', function(){ input.value = b.getAttribute('data-suggest'); render(); input.focus(); });
  });
  var clear = document.getElementById('clear-search');
  if (clear) clear.addEventListener('click', function(){ input.value = ''; cats.forEach(function(r){ r.checked = r.value === ''; }); render(); input.focus(); });
  var fb = document.getElementById('filters-box');
  if (fb && window.matchMedia('(max-width: 960px)').matches && !selectedCat()) fb.open = false;
  render(false);
})();
