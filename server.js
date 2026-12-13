<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>तकदीर का बादशाह - Live Report</title>
  <style>
    * { box-sizing: border-box; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #f9fafb; padding: 14px; color: #111827; margin: 0; }
    .container { max-width: 820px; margin: auto; }
    .top-bar { display: flex; justify-content: space-between; align-items: center; padding: 8px 4px 12px; border-bottom: 1px solid #e5e7eb; margin-bottom: 16px; font-size: 13px; color: #4b5563; font-weight: 600; }
    .live-badge { color: #16a34a; font-weight: 600; font-size: 12px; }
    .header { margin-bottom: 16px; }
    .header h1 { margin: 0; font-size: 20px; font-weight: 700; color: #111827; }
    .header p { margin: 3px 0 0; font-size: 12px; color: #6b7280; }
    
    .grid-5 { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; margin-bottom: 8px; }
    .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 16px; }
    @media (max-width: 600px) {
      .grid-5 { grid-template-columns: repeat(2, 1fr); }
    }
    .card { background: #ffffff; padding: 14px; border-radius: 10px; border: 1px solid #e5e7eb; }
    .card.green { background: #ecfdf5; border-color: #a7f3d0; }
    .card.red { background: #fef2f2; border-color: #fecaca; }
    .c-title { font-size: 10px; color: #6b7280; font-weight: 700; text-transform: uppercase; letter-spacing: 0.3px; }
    .c-num { font-size: 24px; font-weight: 800; margin: 6px 0 3px; color: #111827; }
    .green .c-num { color: #16a34a; }
    .red .c-num { color: #dc2626; }
    .c-sub { font-size: 11px; color: #6b7280; }

    .box { background: #ffffff; border: 1px solid #e5e7eb; border-radius: 10px; padding: 16px; margin-bottom: 16px; }
    .box-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; flex-wrap: wrap; gap: 8px; }
    .box-title { font-size: 14px; font-weight: 700; margin: 0; color: #111827; }
    .box-sub { font-size: 11px; color: #6b7280; margin-top: 2px; }
    .pill { font-size: 11px; border: 1px solid #e5e7eb; padding: 4px 10px; border-radius: 6px; color: #374151; background: #fff; }
    
    .chart-summary { font-size: 12px; margin-bottom: 14px; display: flex; gap: 12px; }
    .bars-wrap { display: flex; align-items: flex-end; justify-content: space-between; height: 125px; padding-top: 18px; border-bottom: 1px solid #e5e7eb; gap: 6px; }
    .bar-item { flex: 1; display: flex; flex-direction: column; align-items: center; height: 100%; justify-content: flex-end; }
    .bar-num { font-size: 10px; font-weight: 600; color: #374151; margin-bottom: 3px; }
    .bar-fill { width: 100%; max-width: 55px; background: #1d63ed; border-radius: 3px 3px 0 0; min-height: 2px; }
    .bar-date { font-size: 10px; color: #6b7280; margin-top: 6px; }

    .filter-row { display: flex; gap: 6px; }
    input, select { padding: 6px 10px; border: 1px solid #d1d5db; border-radius: 6px; font-size: 12px; background: #fff; }
    table { width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 12px; }
    th { text-align: left; font-size: 10px; color: #6b7280; text-transform: uppercase; padding: 10px 6px; border-bottom: 1px solid #e5e7eb; }
    td { padding: 11px 6px; border-bottom: 1px solid #f3f4f6; color: #374151; }
    td.name-col { font-weight: 600; color: #111827; }
    .tag { padding: 2px 8px; border-radius: 10px; font-size: 10px; font-weight: 600; display: inline-block; }
    .tag-active { background: #dcfce7; color: #16a34a; }
    .tag-left { background: #fee2e2; color: #dc2626; }
    .tag-pending { background: #fef3c7; color: #d97706; }
    .btn-app { background: #16a34a; color: #fff; border: none; padding: 4px 10px; border-radius: 6px; font-size: 11px; font-weight: 600; cursor: pointer; margin-left: 6px; }

    .ad-row { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 8px; }
    .btn-save { background: #111827; color: #fff; border: none; padding: 6px 14px; border-radius: 6px; font-size: 12px; font-weight: 600; cursor: pointer; }
  </style>
</head>
<body>
  <div class="container">
    <div class="top-bar">
      <span>📊 Live Tracking Report</span>
      <span class="live-badge">● Live</span>
    </div>

    <div class="header">
      <h1>तकदीर का बादशाह</h1>
      <p>Channel: तकदीर का बादशाह • Live performance report</p>
    </div>

    <div class="grid-5">
      <div class="card"><div class="c-title">Landing Page Views</div><div class="c-num" id="views">0</div><div class="c-sub">Saw your page</div></div>
      <div class="card"><div class="c-title">Clicked Join</div><div class="c-num" id="clicks">0</div><div class="c-sub" id="clickPct">0% of views</div></div>
      <div class="card"><div class="c-title">Joined Channel</div><div class="c-num" id="joined">0</div><div class="c-sub" id="joinPct">0% click → join</div></div>
      <div class="card green"><div class="c-title">Active Members</div><div class="c-num" id="active">0</div><div class="c-sub">Still in channel</div></div>
      <div class="card red"><div class="c-title">Left Channel</div><div class="c-num" id="left">0</div><div class="c-sub" id="churnPct">0% churn</div></div>
    </div>

    <div class="grid-3">
      <div class="card"><div class="c-title">Daily Budget</div><div class="c-num" id="budget">-</div><div class="c-sub">Per day</div></div>
      <div class="card"><div class="c-title">Spent</div><div class="c-num" id="spent">-</div><div class="c-sub">So far</div></div>
      <div class="card"><div class="c-title">Cost / Join</div><div class="c-num" id="cpj">-</div><div class="c-sub">Per subscriber</div></div>
    </div>

    <div class="box">
      <div class="box-head">
        <div>
          <h3 class="box-title">Joins Over Time</h3>
          <div class="box-sub">Daily joins • Last 7 days</div>
        </div>
        <span class="pill">📅 Last 7 days</span>
      </div>
      <div class="chart-summary">
        <span><b id="cJoined">0</b> joined</span>
        <span style="color:#16a34a;"><b id="cActive">0</b> active</span>
        <span style="color:#dc2626;"><b id="cLeft">0</b> left</span>
      </div>
      <div class="bars-wrap" id="barsWrap"></div>
    </div>

    <div class="box">
      <div class="box-head">
        <h3 class="box-title">Members (<span id="mCount">0</span> joined)</h3>
        <div class="filter-row">
          <input type="text" id="searchInput" placeholder="Search member..." onkeyup="drawTable()">
          <select id="filterSelect" onchange="drawTable()">
            <option value="ALL">All</option>
            <option value="Pending">Pending</option>
            <option value="Active">Active</option>
            <option value="Left">Left</option>
          </select>
        </div>
      </div>
      <div style="overflow-x:auto;">
        <table>
          <thead>
            <tr>
              <th>MEMBER</th>
              <th>JOINED</th>
              <th>LEFT</th>
              <th>STATUS</th>
            </tr>
          </thead>
          <tbody id="tbody"></tbody>
        </table>
      </div>
    </div>

    <div class="box">
      <div class="box-title">Update Ad Spend (₹)</div>
      <div class="ad-row">
        <input type="number" id="inBudget" placeholder="Daily Budget">
        <input type="number" id="inSpent" placeholder="Total Spent">
        <button class="btn-save" onclick="saveAd()">Save</button>
      </div>
    </div>
  </div>

  <script>
    let membersData = [];

    async function fetchStats() {
      const res = await fetch('/api/stats');
      const d = await res.json();
      const active = Math.max(0, d.joined - d.left);

      document.getElementById('views').innerText = d.views;
      document.getElementById('clicks').innerText = d.clicks;
      document.getElementById('clickPct').innerText = (d.views ? Math.round((d.clicks / d.views) * 100) : 0) + '% of views';
      document.getElementById('joined').innerText = d.joined;
      document.getElementById('joinPct').innerText = (d.clicks ? Math.round((d.joined / d.clicks) * 100) : 0) + '% click → join';
      document.getElementById('active').innerText = active;
      document.getElementById('left').innerText = d.left;
      document.getElementById('churnPct').innerText = (d.joined ? Math.round((d.left / d.joined) * 100) : 0) + '% churn';

      document.getElementById('cJoined').innerText = d.joined;
      document.getElementById('cActive').innerText = active;
      document.getElementById('cLeft').innerText = d.left;
      document.getElementById('mCount').innerText = d.joined;

      if (d.budget > 0) document.getElementById('budget').innerText = '₹' + d.budget;
      if (d.spent > 0) {
        document.getElementById('spent').innerText = '₹' + d.spent;
        document.getElementById('cpj').innerText = '₹' + (d.joined > 0 ? (d.spent / d.joined).toFixed(1) : d.spent);
      }

      membersData = d.members || [];
      drawChart(membersData.filter(m => m.status !== 'Pending'));
      drawTable();
    }

    async function approveUser(userId) {
      await fetch('/api/approve-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId })
      });
      fetchStats();
    }

    function drawChart(list) {
      const days = [];
      for (let i = 6; i >= 0; i--) {
        const dt = new Date();
        dt.setDate(dt.getDate() - i);
        const full = `${dt.getMonth() + 1}/${dt.getDate()}/${dt.getFullYear()}`;
        const lbl = `${dt.getMonth() + 1}-${String(dt.getDate()).padStart(2, '0')}`;
        const cnt = list.filter(m => m.joinedDate === full).length;
        days.push({ lbl, cnt });
      }
      const max = Math.max(...days.map(x => x.cnt), 1);
      document.getElementById('barsWrap').innerHTML = days.map(day => {
        const h = Math.round((day.cnt / max) * 85);
