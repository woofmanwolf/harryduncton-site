/* The robot mower quiz, shared by /guide/ and /quiz/.
   Edit the questions (Q), the results (R) and the logic (pick) here only. */
window.mowerQuiz = function (opts) {
  var Q = [
    {k:'size', q:'Roughly how big is the lawn you want it to mow?', o:[
      ['s','Small','Under about 300 m², a typical semi or terrace'],
      ['m','Medium','300 to 1,000 m²'],
      ['l','Large','Over 1,000 m², a quarter of an acre or more']]},
    {k:'shape', q:'What shape is it?', o:[
      ['simple','Simple and open','A rectangle with not much in the way'],
      ['some','A few obstacles','Some trees, beds or a path to go round'],
      ['complex','Complicated','Narrow gaps, lots of beds, or bits round corners']]},
    {k:'zones', q:'Is it one lawn, or more than one?', o:[
      ['one','One lawn',''],
      ['linked','Two or more, joined by a path or gap','The mower could drive between them'],
      ['split','Two or more, not joined','Front and back, say, with the house in between']]},
    {k:'slope', q:'How steep is the steepest bit?', o:[
      ['flat','Flat, or nearly',''],
      ['gentle','A gentle slope','You would happily push a mower up it'],
      ['steep','Properly steep','You lean into it with a push mower']]},
    {k:'sky', q:'Stand in the middle. How much open sky can you see?', o:[
      ['open','Lots','Few tall trees or high walls'],
      ['partial','Some','A couple of big trees or a high wall or two'],
      ['enclosed','Not much','Overhanging trees, tall buildings or high walls all round']]},
    {k:'wire', q:'How do you feel about pegging a boundary wire round the edge?', o:[
      ['fine','Fine, if it works','A weekend of work is OK by me'],
      ['rather','I would rather not',''],
      ['never','Absolutely not','']]}
  ];
  var R = {
    wire:{t:'A boundary-wire mower', why:"Wire mowers follow a cable you peg round the edge. They don't need satellites, Wi-Fi or good light, so trees, walls and patchy signal don't bother them, and they're usually the cheapest way in.", watch:['Laying the wire takes an afternoon or a weekend.','Change the layout and you move the wire.','A spade, a fox or a mole can cut it, and finding the break is a job.']},
    rtk:{t:'A wire-free RTK (satellite) mower', why:"RTK mowers use satellite positioning, corrected to within a couple of centimetres, so there's no wire to lay. Your open sky is exactly what they need.", watch:['Big trees and high walls cause dropouts, so check the far corners.','Most need an aerial or a phone signal, so check signal at the end of the garden.','Narrow gaps between buildings are the usual trouble spot.']},
    vision:{t:'A wire-free camera (vision) mower', why:'Vision mowers use cameras to see the edge of the lawn, so they cope where trees and walls block satellites. That suits a small, enclosed garden like yours.', watch:['They need clear edges between lawn and border.','Low light limits when they can mow.','Check how they handle toys, leaves and windfalls on the lawn.']},
    hybrid:{t:'A mower that combines systems', why:'Your garden has a bit of everything: size, obstacles and patches with poor sky. Mowers that combine satellites with cameras or LiDAR (laser scanning) handle mixed gardens best, though they cost more.', watch:['Pay for the navigation your garden needs, not the longest spec sheet.','Check how each model behaves under trees and in narrow gaps.','On bumpy or soft ground, all-wheel drive is worth having.']},
    advice:{t:'Get advice before you buy', why:"Steep slopes and lawns the mower can't drive between are where robot mowers struggle most. Some models cope, but this is the garden where a wrong guess costs the most.", watch:['Check the maximum slope figure against your steepest bit, not the average.','Separate lawns may mean carrying the mower, or buying two.','This is exactly what the garden call is for.']}
  };
  var ans = {}, i = 0;
  var body = opts.body, bar = opts.bar;
  function esc(s) { return s.replace(/[&<>"']/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function pick() {
    if (ans.slope === 'steep' || ans.zones === 'split') return 'advice';
    if (ans.wire === 'fine' && (ans.sky !== 'open' || ans.shape === 'complex')) return 'wire';
    if (ans.sky === 'open' && ans.shape !== 'complex') return 'rtk';
    if (ans.sky === 'enclosed' && ans.size === 's') return 'vision';
    if (ans.size === 'l' || ans.shape === 'complex' || ans.sky !== 'open') return 'hybrid';
    return 'rtk';
  }
  function show() {
    bar.style.width = (i / Q.length * 100) + '%';
    if (i >= Q.length) {
      var key = pick(), r = R[key];
      var cta = key === 'advice' ? 'See the guide plus garden call' : 'Pre-order the guide for ' + opts.price;
      body.innerHTML = '<div class="qres"><span class="tag">Your result</span><h3>' + esc(r.t) + '</h3><p>' + esc(r.why) + '</p><p style="margin-bottom:6px"><b>Watch out for:</b></p><ul>' + r.watch.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('') + "</ul>" + (ans.slope === 'steep' ? '<p><a href="../robot-mower-slopes/">How steep is too steep? Measure your slope in two minutes.</a></p>' : '') + "<p>The guide goes much further: what to pay for within this type, my picks at every budget, and the 2027 models coming to the UK.</p><div class=\"actions\"><a class=\"btn btn-primary\" href=\"" + esc(opts.buyHref) + "\">" + esc(cta) + '</a> <button class="qlink" id="qagain" type="button">Start again</button></div></div>';
      if (opts.onBuy) body.querySelector('.qres .btn-primary').addEventListener('click', opts.onBuy);
      document.getElementById('qagain').addEventListener('click', function () { i = 0; ans = {}; show(); });
      return;
    }
    var q = Q[i];
    body.innerHTML = '<p class="qstep">Question ' + (i + 1) + ' of ' + Q.length + '</p><p class="qq">' + esc(q.q) + '</p><div class="qopts">' + q.o.map(function (o) { return '<button class="qopt" type="button" data-v="' + o[0] + '">' + esc(o[1]) + (o[2] ? '<small>' + esc(o[2]) + '</small>' : '') + '</button>'; }).join('') + '</div><div class="qnav">' + (i ? '<button class="qlink" id="qback" type="button">Back</button>' : '<span></span>') + '</div>';
    body.querySelectorAll('.qopt').forEach(function (b) { b.addEventListener('click', function () { ans[q.k] = b.dataset.v; i++; show(); }); });
    var back = document.getElementById('qback');
    if (back) back.addEventListener('click', function () { i--; show(); });
  }
  show();
};
