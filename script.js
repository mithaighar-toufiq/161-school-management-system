"use strict";
var KEY="tousi161-school-v1";
function uid(p){return p+Date.now().toString(36)+Math.random().toString(36).slice(2,7);}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function inr(n){return "Rs. "+Number(n||0).toLocaleString("en-IN");}
function dOff(n){var d=new Date();d.setDate(d.getDate()+n);return d.toISOString().slice(0,10);}
function seed(){
  var teachers=[
    {id:"t1",name:"Mrs. Sunitha Rao",subject:"Mathematics",phone:"9700000001",qual:"M.Sc, B.Ed"},
    {id:"t2",name:"Mr. David Paul",subject:"English",phone:"9700000002",qual:"M.A, B.Ed"},
    {id:"t3",name:"Mrs. Anitha Reddy",subject:"Science",phone:"9700000003",qual:"M.Sc, B.Ed"},
    {id:"t4",name:"Mr. Syed Imran",subject:"Social Studies",phone:"9700000004",qual:"M.A, B.Ed"},
    {id:"t5",name:"Mrs. Kavitha Nair",subject:"Hindi",phone:"9700000005",qual:"M.A, B.Ed"},
    {id:"t6",name:"Mr. Rohit Verma",subject:"Computer Science",phone:"9700000006",qual:"B.Tech, B.Ed"}
  ];
  var classes=[
    {id:"cl1",name:"Class 8",section:"A",room:"Room 8",capacity:40,teacherId:"t1"},
    {id:"cl2",name:"Class 9",section:"A",room:"Room 10",capacity:40,teacherId:"t3"},
    {id:"cl3",name:"Class 10",section:"A",room:"Room 12",capacity:35,teacherId:"t2"},
    {id:"cl4",name:"Class 10",section:"B",room:"Room 13",capacity:35,teacherId:"t4"}
  ];
  function stu(id,name,roll,cl,gender,guardian){return{id:id,name:name,roll:roll,classId:cl,gender:gender,guardian:guardian,phone:"96000000"+roll+cl.slice(2)};}
  var students=[
    stu("s1","Aarav Kumar",1,"cl3","Male","Rajesh Kumar"),
    stu("s2","Divya Reddy",2,"cl3","Female","Suresh Reddy"),
    stu("s3","Mohammed Faizan",3,"cl3","Male","Abdul Rahman"),
    stu("s4","Sneha Patil",1,"cl4","Female","Vijay Patil"),
    stu("s5","Kiran Shah",2,"cl4","Male","Nilesh Shah"),
    stu("s6","Ananya Iyer",1,"cl2","Female","Deepak Iyer"),
    stu("s7","Rohan Mehta",2,"cl2","Male","Sanjay Mehta"),
    stu("s8","Priya Nair",3,"cl2","Female","Manoj Nair"),
    stu("s9","Vikram Singh",1,"cl1","Male","Harpreet Singh"),
    stu("s10","Meera Joseph",2,"cl1","Female","Thomas Joseph"),
    stu("s11","Aditya Rao",3,"cl1","Male","Krishna Rao"),
    stu("s12","Zoya Khan",4,"cl3","Female","Imran Khan")
  ];
  function att(id,daysAgo,cl,absentIds,lateIds){
    var records={};
    students.filter(function(s){return s.classId===cl;}).forEach(function(s){
      records[s.id]=absentIds.indexOf(s.id)>=0?"Absent":(lateIds.indexOf(s.id)>=0?"Late":"Present");
    });
    return{id:id,date:dOff(daysAgo),classId:cl,records:records};
  }
  return{
    teachers:teachers,classes:classes,students:students,
    attendance:[att("att1",-1,"cl3",["s3"],[]),att("att2",0,"cl3",[],["s12"]),att("att3",-1,"cl1",["s9"],["s11"])],
    fees:[
      {id:"f1",studentId:"s1",term:"Term 1",amount:15000,paid:15000,date:dOff(-20),receipt:"REC-1001"},
      {id:"f2",studentId:"s2",term:"Term 1",amount:15000,paid:10000,date:dOff(-18),receipt:"REC-1002"},
      {id:"f3",studentId:"s4",term:"Term 1",amount:15000,paid:0,date:dOff(-15),receipt:"REC-1003"},
      {id:"f4",studentId:"s6",term:"Term 1",amount:13500,paid:13500,date:dOff(-12),receipt:"REC-1004"},
      {id:"f5",studentId:"s9",term:"Term 1",amount:12000,paid:6000,date:dOff(-10),receipt:"REC-1005"},
      {id:"f6",studentId:"s12",term:"Term 1",amount:15000,paid:15000,date:dOff(-8),receipt:"REC-1006"}
    ],
    timetable:[
      {id:"tt1",classId:"cl3",day:"Monday",period:1,time:"09:00",subject:"Mathematics",teacherId:"t1"},
      {id:"tt2",classId:"cl3",day:"Monday",period:2,time:"09:45",subject:"English",teacherId:"t2"},
      {id:"tt3",classId:"cl3",day:"Tuesday",period:1,time:"09:00",subject:"Science",teacherId:"t3"},
      {id:"tt4",classId:"cl3",day:"Wednesday",period:1,time:"09:00",subject:"Social Studies",teacherId:"t4"},
      {id:"tt5",classId:"cl1",day:"Monday",period:1,time:"09:00",subject:"Science",teacherId:"t3"},
      {id:"tt6",classId:"cl1",day:"Monday",period:2,time:"09:45",subject:"Mathematics",teacherId:"t1"},
      {id:"tt7",classId:"cl2",day:"Monday",period:1,time:"09:00",subject:"English",teacherId:"t2"}
    ],
    results:[
      {id:"r1",studentId:"s1",exam:"Mid-Term",subject:"Mathematics",marks:88,max:100},
      {id:"r2",studentId:"s1",exam:"Mid-Term",subject:"English",marks:76,max:100},
      {id:"r3",studentId:"s1",exam:"Mid-Term",subject:"Science",marks:92,max:100},
      {id:"r4",studentId:"s2",exam:"Mid-Term",subject:"Mathematics",marks:95,max:100},
      {id:"r5",studentId:"s2",exam:"Mid-Term",subject:"English",marks:90,max:100},
      {id:"r6",studentId:"s2",exam:"Mid-Term",subject:"Science",marks:89,max:100},
      {id:"r7",studentId:"s3",exam:"Mid-Term",subject:"Mathematics",marks:54,max:100},
      {id:"r8",studentId:"s3",exam:"Mid-Term",subject:"English",marks:61,max:100},
      {id:"r9",studentId:"s6",exam:"Mid-Term",subject:"Mathematics",marks:81,max:100},
      {id:"r10",studentId:"s9",exam:"Mid-Term",subject:"Mathematics",marks:38,max:100}
    ]
  };
}
var state;
try{var raw=localStorage.getItem(KEY);state=raw?JSON.parse(raw):seed();if(!state.students)throw new Error("bad");}catch(e){state=seed();}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}
function $(id){return document.getElementById(id);}
function msg(t,err){var m=$("msg");m.textContent=t;m.className="msg show"+(err?" error":"");}
function studentById(id){return state.students.filter(function(s){return s.id===id;})[0];}
function teacherById(id){return state.teachers.filter(function(t){return t.id===id;})[0];}
function classById(id){return state.classes.filter(function(c){return c.id===id;})[0];}
function classLabel(c){return c?c.name+" - "+c.section:"(no class)";}
function classCount(cid){return state.students.filter(function(s){return s.classId===cid;}).length;}
function feeStatus(f){return f.paid>=f.amount?"Paid":(f.paid>0?"Partial":"Unpaid");}
function pill(s){return '<span class="pill '+esc(s.toLowerCase())+'">'+esc(s)+'</span>';}
function grade(pct){return pct>=90?"A+":pct>=80?"A":pct>=70?"B":pct>=60?"C":pct>=50?"D":pct>=40?"E":"F";}
function validPhone(v){return v===""||/^[0-9]{10}$/.test(v);}
function attendancePct(sid){
  var total=0,present=0;
  state.attendance.forEach(function(a){if(a.records[sid]){total++;if(a.records[sid]!=="Absent")present++;}});
  return total?Math.round(present/total*100):null;
}
function studentAvg(sid){
  var rs=state.results.filter(function(r){return r.studentId===sid;});
  if(!rs.length)return null;
  return Math.round(rs.reduce(function(s,r){return s+r.marks/r.max*100;},0)/rs.length);
}

function fillSelects(){
  var classOpts=state.classes.map(function(c){return '<option value="'+c.id+'">'+esc(classLabel(c))+' ('+classCount(c.id)+'/'+c.capacity+')</option>';}).join("");
  ["sfClass","ttClass","ttShowClass","attClass"].forEach(function(id){var cur=$(id).value;$(id).innerHTML=classOpts;if(cur)$(id).value=cur;});
  var curF=$("studentClassFilter").value;
  $("studentClassFilter").innerHTML='<option value="">All classes</option>'+classOpts;
  if(curF)$("studentClassFilter").value=curF;
  var teacherOpts=state.teachers.map(function(t){return '<option value="'+t.id+'">'+esc(t.name)+' - '+esc(t.subject)+'</option>';}).join("");
  $("cfTeacher").innerHTML='<option value="">No class teacher</option>'+teacherOpts;
  $("ttTeacher").innerHTML=teacherOpts;
  var stuOpts=state.students.slice().sort(function(a,b){return a.name.localeCompare(b.name);}).map(function(s){
    return '<option value="'+s.id+'">'+esc(s.name)+' ('+esc(classLabel(classById(s.classId)))+', Roll '+s.roll+')</option>';
  }).join("");
  $("ffStudent").innerHTML=stuOpts;
  $("rfStudent").innerHTML=stuOpts;
}

function renderDashboard(){
  var billed=state.fees.reduce(function(s,f){return s+f.amount;},0);
  var collected=state.fees.reduce(function(s,f){return s+f.paid;},0);
  var todayAtt=state.attendance.filter(function(a){return a.date===dOff(0);});
  var tTotal=0,tPresent=0;
  todayAtt.forEach(function(a){Object.keys(a.records).forEach(function(k){tTotal++;if(a.records[k]!=="Absent")tPresent++;});});
  var avgs=state.students.map(function(s){return studentAvg(s.id);}).filter(function(x){return x!=null;});
  var schoolAvg=avgs.length?Math.round(avgs.reduce(function(s,x){return s+x;},0)/avgs.length):0;
  var items=[[state.students.length,"Students"],[state.teachers.length,"Teachers"],[state.classes.length,"Classes / sections"],
    [tTotal?Math.round(tPresent/tTotal*100)+"%":"No data","Attendance today"],
    [inr(collected),"Fees collected"],[inr(billed-collected),"Fees pending"],
    [schoolAvg+"%","Average marks"],[state.results.length,"Result entries"]];
  $("stats").innerHTML=items.map(function(i){return '<div class="stat"><b>'+esc(i[0])+'</b><span>'+esc(i[1])+'</span></div>';}).join("");
  var maxC=Math.max.apply(null,state.classes.map(function(c){return classCount(c.id);}).concat([1]));
  $("dashClasses").innerHTML=state.classes.map(function(c){
    return '<div class="bar-row"><span>'+esc(classLabel(c))+'</span><div class="bar"><i style="width:'+Math.round(classCount(c.id)/maxC*100)+'%"></i></div><span>'+classCount(c.id)+' students</span></div>';
  }).join("")||'<p class="empty">No classes.</p>';
  var counts={Paid:0,Partial:0,Unpaid:0};
  state.fees.forEach(function(f){counts[feeStatus(f)]++;});
  $("dashFees").innerHTML='<table><tr><th>Status</th><th>Records</th></tr>'+Object.keys(counts).map(function(k){
    return '<tr><td>'+pill(k)+'</td><td>'+counts[k]+'</td></tr>';}).join("")+'</table>';
  var toppers=state.classes.map(function(c){
    var best=null,bestAvg=-1;
    state.students.filter(function(s){return s.classId===c.id;}).forEach(function(s){
      var a=studentAvg(s.id);if(a!=null&&a>bestAvg){bestAvg=a;best=s;}
    });
    return{className:classLabel(c),student:best,avg:bestAvg};
  }).filter(function(x){return x.student;});
  $("dashToppers").innerHTML=toppers.length?'<table><tr><th>Class</th><th>Topper</th><th>Average</th><th>Grade</th></tr>'+
    toppers.map(function(x){return '<tr><td>'+esc(x.className)+'</td><td>'+esc(x.student.name)+'</td><td>'+x.avg+'%</td><td class="grade">'+grade(x.avg)+'</td></tr>';}).join("")+'</table>'
    :'<p class="empty">No results yet.</p>';
}

function renderStudents(){
  var q=$("studentSearch").value.trim().toLowerCase(),cf=$("studentClassFilter").value,sort=$("studentSort").value;
  var list=state.students.filter(function(s){
    return(!cf||s.classId===cf)&&(!q||(s.name+" "+s.guardian+" "+s.phone).toLowerCase().indexOf(q)>=0);
  });
  list.sort(function(a,b){
    if(sort==="roll")return a.roll-b.roll||a.name.localeCompare(b.name);
    if(sort==="class")return classLabel(classById(a.classId)).localeCompare(classLabel(classById(b.classId)))||a.roll-b.roll;
    return a.name.localeCompare(b.name);
  });
  $("studentList").innerHTML=list.length?'<table><tr><th>Roll</th><th>Student</th><th>Class</th><th>Guardian</th><th>Attendance</th><th>Avg marks</th><th>Actions</th></tr>'+
    list.map(function(s){var ap=attendancePct(s.id),avg=studentAvg(s.id);
      return '<tr><td>'+s.roll+'</td><td><strong>'+esc(s.name)+'</strong><br><span class="meta">'+esc(s.gender)+'</span></td>'+
      '<td>'+esc(classLabel(classById(s.classId)))+'</td><td>'+esc(s.guardian||"-")+'<br><span class="meta">'+esc(s.phone||"")+'</span></td>'+
      '<td>'+(ap==null?"No data":ap+"%")+'</td><td>'+(avg==null?"No data":avg+"% ("+grade(avg)+")")+'</td>'+
      '<td><div class="row"><button class="small" data-sedit="'+s.id+'">Edit</button><button class="small danger" data-sdel="'+s.id+'">Delete</button></div></td></tr>';
    }).join("")+'</table>':'<p class="empty">No students match.</p>';
  Array.prototype.forEach.call(document.querySelectorAll("[data-sedit]"),function(b){b.addEventListener("click",function(){
    var s=studentById(b.getAttribute("data-sedit"));if(!s)return;
    $("sfId").value=s.id;$("sfName").value=s.name;$("sfRoll").value=s.roll;$("sfClass").value=s.classId;
    $("sfGender").value=s.gender;$("sfGuardian").value=s.guardian;$("sfPhone").value=s.phone;
    $("sfTitle").textContent="Edit student";$("sfSubmit").textContent="Update student";msg("Editing student: "+s.name);
  });});
  Array.prototype.forEach.call(document.querySelectorAll("[data-sdel]"),function(b){b.addEventListener("click",function(){
    var id=b.getAttribute("data-sdel"),s=studentById(id);
    state.students=state.students.filter(function(x){return x.id!==id;});
    state.fees=state.fees.filter(function(f){return f.studentId!==id;});
    state.results=state.results.filter(function(r){return r.studentId!==id;});
    save();renderAll();msg("Deleted student: "+(s?s.name:id)+" (fees and results removed too).");
  });});
}

function renderTeachers(){
  var q=$("teacherSearch").value.trim().toLowerCase();
  var list=state.teachers.filter(function(t){return!q||(t.name+" "+t.subject).toLowerCase().indexOf(q)>=0;});
  $("teacherGrid").innerHTML=list.length?list.map(function(t){
    var ct=state.classes.filter(function(c){return c.teacherId===t.id;}).map(classLabel);
    var periods=state.timetable.filter(function(x){return x.teacherId===t.id;}).length;
    return '<div class="tile"><h3>'+esc(t.name)+'</h3><p class="meta">'+esc(t.subject)+'<br>'+esc(t.qual||"")+'<br>'+esc(t.phone||"no phone")+'</p>'+
      '<div class="big">'+periods+' periods / week</div><p class="meta">'+(ct.length?"Class teacher: "+esc(ct.join(", ")):"Not a class teacher")+'</p>'+
      '<div class="row"><button class="small" data-tedit="'+t.id+'">Edit</button><button class="small danger" data-tdel="'+t.id+'">Delete</button></div></div>';
  }).join(""):'<p class="empty">No teachers match.</p>';
  Array.prototype.forEach.call(document.querySelectorAll("[data-tedit]"),function(b){b.addEventListener("click",function(){
    var t=teacherById(b.getAttribute("data-tedit"));if(!t)return;
    $("tfId").value=t.id;$("tfName").value=t.name;$("tfSubject").value=t.subject;$("tfPhone").value=t.phone;$("tfQual").value=t.qual;
    $("tfTitle").textContent="Edit teacher";$("tfSubmit").textContent="Update teacher";msg("Editing: "+t.name);
  });});
  Array.prototype.forEach.call(document.querySelectorAll("[data-tdel]"),function(b){b.addEventListener("click",function(){
    var id=b.getAttribute("data-tdel"),t=teacherById(id);
    state.teachers=state.teachers.filter(function(x){return x.id!==id;});
    state.timetable=state.timetable.filter(function(x){return x.teacherId!==id;});
    state.classes.forEach(function(c){if(c.teacherId===id)c.teacherId="";});
    save();renderAll();msg("Deleted teacher: "+(t?t.name:id));
  });});
}

function renderClasses(){
  $("classGrid").innerHTML=state.classes.length?state.classes.map(function(c){
    var n=classCount(c.id),pct=c.capacity?Math.round(n/c.capacity*100):0,t=teacherById(c.teacherId);
    return '<div class="tile"><h3>'+esc(classLabel(c))+'</h3><p class="meta">'+esc(c.room||"No room")+'<br>Class teacher: '+esc(t?t.name:"Not assigned")+'</p>'+
      '<div class="bar"><i style="width:'+Math.min(pct,100)+'%"></i></div>'+
      '<div class="big">'+n+' / '+c.capacity+' students</div>'+
      '<div class="row"><button class="small danger" data-cdel="'+c.id+'">Delete class</button></div></div>';
  }).join(""):'<p class="empty">No classes.</p>';
  Array.prototype.forEach.call(document.querySelectorAll("[data-cdel]"),function(b){b.addEventListener("click",function(){
    var c=classById(b.getAttribute("data-cdel"));if(!c)return;
    if(classCount(c.id)>0){msg("Cannot delete "+classLabel(c)+": it has "+classCount(c.id)+" student(s). Move or delete them first.",true);return;}
    state.classes=state.classes.filter(function(x){return x.id!==c.id;});
    state.timetable=state.timetable.filter(function(x){return x.classId!==c.id;});
    save();renderAll();msg("Class deleted: "+classLabel(c));
  });});
  renderTimetable();
}
function renderTimetable(){
  var cid=$("ttShowClass").value||(state.classes[0]&&state.classes[0].id);
  var days=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  var entries=state.timetable.filter(function(x){return x.classId===cid;});
  if(!entries.length){$("ttGrid").innerHTML='<p class="empty">No timetable entries for this class yet.</p>';return;}
  var maxP=Math.max.apply(null,entries.map(function(x){return x.period;}));
  var html='<table><tr><th>Day</th>';
  for(var p=1;p<=maxP;p++)html+='<th>Period '+p+'</th>';
  html+='</tr>';
  days.forEach(function(day){
    var dayEntries=entries.filter(function(x){return x.day===day;});
    if(!dayEntries.length)return;
    html+='<tr><td><strong>'+day+'</strong></td>';
    for(var p2=1;p2<=maxP;p2++){
      var e=dayEntries.filter(function(x){return x.period===p2;})[0];
      if(e){var t=teacherById(e.teacherId);
        html+='<td><strong>'+esc(e.subject)+'</strong><br><span class="meta">'+esc(e.time)+' &middot; '+esc(t?t.name:"-")+'</span><br><button class="small danger" data-ttdel="'+e.id+'">Remove</button></td>';
      }else html+='<td><span class="meta">-</span></td>';
    }
    html+='</tr>';
  });
  $("ttGrid").innerHTML=html+'</table>';
  Array.prototype.forEach.call(document.querySelectorAll("[data-ttdel]"),function(b){b.addEventListener("click",function(){
    state.timetable=state.timetable.filter(function(x){return x.id!==b.getAttribute("data-ttdel");});
    save();renderAll();msg("Timetable entry removed.");
  });});
}

function loadRoster(){
  var cid=$("attClass").value,date=$("attDate").value;
  if(!cid||!date){$("attErr").textContent="Select a class and a date.";return;}
  $("attErr").textContent="";
  var roster=state.students.filter(function(s){return s.classId===cid;}).sort(function(a,b){return a.roll-b.roll;});
  var existing=state.attendance.filter(function(a){return a.classId===cid&&a.date===date;})[0];
  if(!roster.length){$("attRoster").innerHTML='<p class="empty">No students in this class.</p>';$("attSummary").innerHTML="";return;}
  $("attSummary").innerHTML='<p class="meta">'+esc(classLabel(classById(cid)))+' on '+esc(date)+(existing?" - saved attendance loaded, you can update it.":" - not saved yet.")+'</p>';
  $("attRoster").innerHTML=roster.map(function(s){
    var cur=existing&&existing.records[s.id]?existing.records[s.id]:"Present";
    return '<div class="att-row"><span><strong>Roll '+s.roll+'</strong> - '+esc(s.name)+'</span><span class="opts">'+
      ["Present","Absent","Late"].map(function(opt){
        return '<label><input type="radio" name="att-'+s.id+'" value="'+opt+'"'+(cur===opt?" checked":"")+'> '+opt+'</label>';
      }).join("")+'</span></div>';
  }).join("");
}
function renderAttPercent(){
  var rows=state.students.map(function(s){return{s:s,pct:attendancePct(s.id)};})
    .filter(function(x){return x.pct!=null;}).sort(function(a,b){return a.pct-b.pct;});
  $("attPercent").innerHTML=rows.length?'<table><tr><th>Student</th><th>Class</th><th>Attendance</th><th>Status</th></tr>'+
    rows.map(function(x){return '<tr><td>'+esc(x.s.name)+'</td><td>'+esc(classLabel(classById(x.s.classId)))+'</td><td>'+x.pct+'%</td><td>'+(x.pct>=75?pill("Present").replace("Present","Good"):pill("Absent").replace("Absent","Below 75%"))+'</td></tr>';}).join("")+'</table>'
    :'<p class="empty">No attendance saved yet.</p>';
}

function renderFees(){
  var billed=state.fees.reduce(function(s,f){return s+f.amount;},0);
  var collected=state.fees.reduce(function(s,f){return s+f.paid;},0);
  $("feeStats").innerHTML=[[inr(billed),"Total billed"],[inr(collected),"Collected"],[inr(billed-collected),"Pending"],[state.fees.length,"Fee records"]]
    .map(function(i){return '<div class="stat"><b>'+esc(i[0])+'</b><span>'+esc(i[1])+'</span></div>';}).join("");
  var q=$("feeSearch").value.trim().toLowerCase(),st=$("feeStatusFilter").value;
  var list=state.fees.filter(function(f){var s=studentById(f.studentId);
    return(!st||feeStatus(f)===st)&&(!q||(((s?s.name:"")+" "+f.term+" "+f.receipt).toLowerCase().indexOf(q)>=0));
  }).slice().reverse();
  $("feeList").innerHTML=list.length?'<table><tr><th>Receipt</th><th>Student</th><th>Term</th><th>Amount</th><th>Paid</th><th>Balance</th><th>Status</th><th>Actions</th></tr>'+
    list.map(function(f){var s=studentById(f.studentId);
      return '<tr><td>'+esc(f.receipt)+'<br><span class="meta">'+esc(f.date)+'</span></td><td>'+esc(s?s.name:"(removed)")+
      '<br><span class="meta">'+esc(s?classLabel(classById(s.classId)):"")+'</span></td><td>'+esc(f.term)+'</td><td>'+inr(f.amount)+'</td><td>'+inr(f.paid)+'</td><td>'+inr(f.amount-f.paid)+'</td><td>'+pill(feeStatus(f))+'</td>'+
      '<td><div class="row"><button class="small" data-receipt="'+f.id+'">Receipt</button>'+
      (f.paid<f.amount?'<input type="number" min="1" placeholder="Pay Rs." style="width:90px;padding:6px" id="fpay-'+f.id+'"><button class="small" data-fpay="'+f.id+'">Record payment</button>':"")+
      '<button class="small danger" data-fdel="'+f.id+'">Delete</button></div></td></tr>';
    }).join("")+'</table>':'<p class="empty">No fee records match.</p>';
  Array.prototype.forEach.call(document.querySelectorAll("[data-receipt]"),function(b){b.addEventListener("click",function(){
    var f=state.fees.filter(function(x){return x.id===b.getAttribute("data-receipt");})[0];if(!f)return;
    var s=studentById(f.studentId);
    $("receiptBox").innerHTML='<div class="receipt"><h3>Fee Receipt - '+esc(f.receipt)+'</h3>'+
      '<p class="meta">Sunrise Public School (demo)<br>Student: <strong>'+esc(s?s.name:"(removed)")+'</strong> ('+esc(s?classLabel(classById(s.classId)):"")+')<br>'+
      'Term: '+esc(f.term)+' &middot; Date: '+esc(f.date)+'<br>Amount: '+inr(f.amount)+' &middot; Paid: '+inr(f.paid)+' &middot; Balance: '+inr(f.amount-f.paid)+' &middot; Status: '+feeStatus(f)+'<br>'+
      'Demo receipt only - not a real payment document.</p></div>';
    msg("Receipt "+f.receipt+" shown above the fee list.");
  });});
  Array.prototype.forEach.call(document.querySelectorAll("[data-fpay]"),function(b){b.addEventListener("click",function(){
    var f=state.fees.filter(function(x){return x.id===b.getAttribute("data-fpay");})[0];if(!f)return;
    var amt=Number($("fpay-"+f.id).value);
    if(isNaN(amt)||amt<=0){msg("Enter a payment amount above 0.",true);return;}
    if(f.paid+amt>f.amount){msg("Payment exceeds balance of "+inr(f.amount-f.paid)+".",true);return;}
    f.paid+=Math.round(amt);save();renderAll();
    msg("Payment recorded for "+f.receipt+". Status: "+feeStatus(f)+", balance "+inr(f.amount-f.paid)+".");
  });});
  Array.prototype.forEach.call(document.querySelectorAll("[data-fdel]"),function(b){b.addEventListener("click",function(){
    state.fees=state.fees.filter(function(x){return x.id!==b.getAttribute("data-fdel");});
    save();renderAll();msg("Fee record deleted.");
  });});
}

function renderResults(){
  var q=$("resultSearch").value.trim().toLowerCase(),exam=$("resultExamFilter").value;
  var list=state.results.filter(function(r){var s=studentById(r.studentId);
    return(!exam||r.exam===exam)&&(!q||(((s?s.name:"")+" "+r.subject).toLowerCase().indexOf(q)>=0));
  });
  $("resultList").innerHTML=list.length?'<table><tr><th>Student</th><th>Exam</th><th>Subject</th><th>Marks</th><th>Percent</th><th>Grade</th><th>Actions</th></tr>'+
    list.map(function(r){var s=studentById(r.studentId);var pct=Math.round(r.marks/r.max*100);
      return '<tr><td>'+esc(s?s.name:"(removed)")+'<br><span class="meta">'+esc(s?classLabel(classById(s.classId)):"")+'</span></td><td>'+esc(r.exam)+'</td><td>'+esc(r.subject)+'</td>'+
      '<td>'+r.marks+' / '+r.max+'</td><td>'+pct+'%</td><td class="grade">'+grade(pct)+'</td>'+
      '<td><button class="small danger" data-rdel="'+r.id+'">Delete</button></td></tr>';
    }).join("")+'</table>':'<p class="empty">No results match.</p>';
  Array.prototype.forEach.call(document.querySelectorAll("[data-rdel]"),function(b){b.addEventListener("click",function(){
    state.results=state.results.filter(function(x){return x.id!==b.getAttribute("data-rdel");});
    save();renderAll();msg("Result deleted.");
  });});
  var rows=state.students.map(function(s){
    var rs=state.results.filter(function(r){return r.studentId===s.id;});
    return{s:s,count:rs.length,avg:studentAvg(s.id),
      passed:rs.filter(function(r){return r.marks/r.max>=0.4;}).length};
  }).filter(function(x){return x.count>0;}).sort(function(a,b){return b.avg-a.avg;});
  $("reportSummary").innerHTML=rows.length?'<table><tr><th>Rank</th><th>Student</th><th>Class</th><th>Subjects</th><th>Average</th><th>Grade</th><th>Passed</th></tr>'+
    rows.map(function(x,i){return '<tr><td>'+(i+1)+'</td><td>'+esc(x.s.name)+'</td><td>'+esc(classLabel(classById(x.s.classId)))+'</td><td>'+x.count+'</td><td>'+x.avg+'%</td><td class="grade">'+grade(x.avg)+'</td><td>'+x.passed+'/'+x.count+'</td></tr>';}).join("")+'</table>'
    :'<p class="empty">No results yet.</p>';
}

function renderAll(){fillSelects();renderDashboard();renderStudents();renderTeachers();renderClasses();renderAttPercent();renderFees();renderResults();}

Array.prototype.forEach.call(document.querySelectorAll("#mainNav button"),function(b){
  b.addEventListener("click",function(){
    Array.prototype.forEach.call(document.querySelectorAll("#mainNav button"),function(x){x.classList.remove("active");});
    b.classList.add("active");
    Array.prototype.forEach.call(document.querySelectorAll(".view"),function(v){v.classList.remove("active");});
    $("view-"+b.getAttribute("data-view")).classList.add("active");
    if(b.getAttribute("data-view")==="attendance"&&!$("attRoster").innerHTML)loadRoster();
  });
});
["studentSearch","studentClassFilter","studentSort"].forEach(function(id){$(id).addEventListener("input",renderStudents);$(id).addEventListener("change",renderStudents);});
$("teacherSearch").addEventListener("input",renderTeachers);
$("ttShowClass").addEventListener("change",renderTimetable);
["feeSearch","feeStatusFilter"].forEach(function(id){$(id).addEventListener("input",renderFees);$(id).addEventListener("change",renderFees);});
["resultSearch","resultExamFilter"].forEach(function(id){$(id).addEventListener("input",renderResults);$(id).addEventListener("change",renderResults);});
$("resetBtn").addEventListener("click",function(){state=seed();save();$("receiptBox").innerHTML="";renderAll();loadRoster();msg("Demo data reset.");});
$("attLoadBtn").addEventListener("click",loadRoster);
$("attClass").addEventListener("change",loadRoster);
$("attDate").addEventListener("change",loadRoster);
$("attAllPresentBtn").addEventListener("click",function(){
  Array.prototype.forEach.call(document.querySelectorAll('#attRoster input[value="Present"]'),function(r){r.checked=true;});
  msg("All marked present. Click Save attendance to store it.");
});
$("attSaveBtn").addEventListener("click",function(){
  var cid=$("attClass").value,date=$("attDate").value;
  if(!cid||!date){$("attErr").textContent="Select a class and a date first.";return;}
  var roster=state.students.filter(function(s){return s.classId===cid;});
  if(!roster.length){$("attErr").textContent="No students in this class.";return;}
  var records={},missing=0;
  roster.forEach(function(s){
    var sel=document.querySelector('input[name="att-'+s.id+'"]:checked');
    if(!sel)missing++;else records[s.id]=sel.value;
  });
  if(missing){$("attErr").textContent="Load the roster first, then save.";return;}
  $("attErr").textContent="";
  var existing=state.attendance.filter(function(a){return a.classId===cid&&a.date===date;})[0];
  if(existing)existing.records=records;
  else state.attendance.push({id:uid("att"),date:date,classId:cid,records:records});
  save();renderAll();loadRoster();
  var present=Object.keys(records).filter(function(k){return records[k]!=="Absent";}).length;
  msg("Attendance saved for "+classLabel(classById(cid))+" on "+date+": "+present+"/"+roster.length+" present ("+Math.round(present/roster.length*100)+"%).");
});

$("sfCancel").addEventListener("click",function(){$("studentForm").reset();$("sfId").value="";$("sfTitle").textContent="Add student";$("sfSubmit").textContent="Save student";$("sfErr").textContent="";fillSelects();});
$("studentForm").addEventListener("submit",function(ev){
  ev.preventDefault();
  var name=$("sfName").value.trim(),roll=Number($("sfRoll").value),cid=$("sfClass").value,phone=$("sfPhone").value.trim(),id=$("sfId").value;
  if(name.length<2){$("sfErr").textContent="Student name is required.";return;}
  if(isNaN(roll)||roll<1){$("sfErr").textContent="Roll number must be 1 or more.";return;}
  if(!cid){$("sfErr").textContent="Select a class.";return;}
  if(!validPhone(phone)){$("sfErr").textContent="Guardian phone must be exactly 10 digits (or blank).";return;}
  if(state.students.some(function(s){return s.classId===cid&&s.roll===roll&&s.id!==id;})){
    $("sfErr").textContent="Roll "+roll+" is already taken in "+classLabel(classById(cid))+".";return;
  }
  var cls=classById(cid);
  var moving=id&&studentById(id)&&studentById(id).classId!==cid;
  if((!id||moving)&&cls&&classCount(cid)>=cls.capacity){
    $("sfErr").textContent=classLabel(cls)+" is full ("+cls.capacity+" capacity).";return;
  }
  $("sfErr").textContent="";
  var data={name:name,roll:Math.round(roll),classId:cid,gender:$("sfGender").value,guardian:$("sfGuardian").value.trim(),phone:phone};
  if(id){var s=studentById(id);if(!s){$("sfErr").textContent="Student no longer exists.";return;}
    Object.keys(data).forEach(function(k){s[k]=data[k];});msg("Student updated: "+name);
  }else{data.id=uid("s");state.students.push(data);msg("Student added: "+name+" ("+classLabel(cls)+", Roll "+roll+")");}
  save();$("sfCancel").click();renderAll();
});

$("tfCancel").addEventListener("click",function(){$("teacherForm").reset();$("tfId").value="";$("tfTitle").textContent="Add teacher";$("tfSubmit").textContent="Save teacher";$("tfErr").textContent="";});
$("teacherForm").addEventListener("submit",function(ev){
  ev.preventDefault();
  var name=$("tfName").value.trim(),subject=$("tfSubject").value.trim(),phone=$("tfPhone").value.trim();
  if(name.length<3){$("tfErr").textContent="Teacher name is required.";return;}
  if(subject.length<2){$("tfErr").textContent="Subject is required.";return;}
  if(!validPhone(phone)){$("tfErr").textContent="Phone must be exactly 10 digits (or blank).";return;}
  $("tfErr").textContent="";
  var data={name:name,subject:subject,phone:phone,qual:$("tfQual").value.trim()};
  var id=$("tfId").value;
  if(id){var t=teacherById(id);if(!t){$("tfErr").textContent="Teacher no longer exists.";return;}
    Object.keys(data).forEach(function(k){t[k]=data[k];});msg("Teacher updated: "+name);
  }else{data.id=uid("t");state.teachers.push(data);msg("Teacher added: "+name);}
  save();$("tfCancel").click();renderAll();
});

$("classForm").addEventListener("submit",function(ev){
  ev.preventDefault();
  var name=$("cfName").value.trim(),section=$("cfSection").value.trim().toUpperCase(),cap=Number($("cfCapacity").value);
  if(name.length<2){$("cfErr").textContent="Class name is required.";return;}
  if(!section){$("cfErr").textContent="Section is required.";return;}
  if(state.classes.some(function(c){return c.name.toLowerCase()===name.toLowerCase()&&c.section===section;})){
    $("cfErr").textContent=name+" - "+section+" already exists.";return;
  }
  if(isNaN(cap)||cap<1||cap>200){$("cfErr").textContent="Capacity must be 1 to 200.";return;}
  $("cfErr").textContent="";
  state.classes.push({id:uid("cl"),name:name,section:section,room:$("cfRoom").value.trim(),capacity:Math.round(cap),teacherId:$("cfTeacher").value});
  save();$("cfName").value="";$("cfSection").value="";renderAll();msg("Class added: "+name+" - "+section);
});

$("ttForm").addEventListener("submit",function(ev){
  ev.preventDefault();
  var cid=$("ttClass").value,day=$("ttDay").value,period=Number($("ttPeriod").value),
      subject=$("ttSubject").value.trim(),tid=$("ttTeacher").value,time=$("ttTime").value;
  if(!cid||!tid){$("ttErr").textContent="Select a class and a teacher.";return;}
  if(subject.length<2){$("ttErr").textContent="Subject is required.";return;}
  if(isNaN(period)||period<1||period>10){$("ttErr").textContent="Period must be 1 to 10.";return;}
  if(state.timetable.some(function(x){return x.classId===cid&&x.day===day&&x.period===period;})){
    $("ttErr").textContent="Conflict: "+classLabel(classById(cid))+" already has a subject on "+day+" period "+period+".";return;
  }
  if(state.timetable.some(function(x){return x.teacherId===tid&&x.day===day&&x.period===period;})){
    var t=teacherById(tid);
    $("ttErr").textContent="Conflict: "+(t?t.name:"Teacher")+" already teaches another class on "+day+" period "+period+".";return;
  }
  $("ttErr").textContent="";
  state.timetable.push({id:uid("tt"),classId:cid,day:day,period:period,time:time||"",subject:subject,teacherId:tid});
  save();$("ttSubject").value="";$("ttShowClass").value=cid;renderAll();$("ttShowClass").value=cid;renderTimetable();
  msg("Timetable entry added: "+subject+" on "+day+" period "+period+".");
});

$("feeForm").addEventListener("submit",function(ev){
  ev.preventDefault();
  var sid=$("ffStudent").value,amount=Number($("ffAmount").value),paid=Number($("ffPaid").value||0);
  if(!sid){$("ffErr").textContent="Select a student.";return;}
  if(isNaN(amount)||amount<=0){$("ffErr").textContent="Amount must be above 0 (INR).";return;}
  if(isNaN(paid)||paid<0){$("ffErr").textContent="Paid amount cannot be negative.";return;}
  if(paid>amount){$("ffErr").textContent="Paid amount cannot exceed the fee amount.";return;}
  $("ffErr").textContent="";
  var receipt="REC-"+(1000+state.fees.length+1);
  while(state.fees.some(function(f){return f.receipt===receipt;}))receipt="REC-"+(parseInt(receipt.slice(4),10)+1);
  state.fees.push({id:uid("f"),studentId:sid,term:$("ffTerm").value,amount:Math.round(amount),paid:Math.round(paid),date:dOff(0),receipt:receipt});
  save();$("ffAmount").value="";$("ffPaid").value=0;renderAll();
  msg("Fee record created with receipt "+receipt+": "+inr(amount)+", paid "+inr(paid)+".");
});

$("resultForm").addEventListener("submit",function(ev){
  ev.preventDefault();
  var sid=$("rfStudent").value,exam=$("rfExam").value,subject=$("rfSubject").value.trim(),
      marks=Number($("rfMarks").value),max=Number($("rfMax").value);
  if(!sid){$("rfErr").textContent="Select a student.";return;}
  if(subject.length<2){$("rfErr").textContent="Subject is required.";return;}
  if(isNaN(max)||max<1){$("rfErr").textContent="Maximum marks must be at least 1.";return;}
  if(isNaN(marks)||marks<0){$("rfErr").textContent="Marks cannot be negative.";return;}
  if(marks>max){$("rfErr").textContent="Marks obtained cannot exceed maximum marks ("+max+").";return;}
  if(state.results.some(function(r){return r.studentId===sid&&r.exam===exam&&r.subject.toLowerCase()===subject.toLowerCase();})){
    $("rfErr").textContent="Duplicate: this student already has a "+exam+" result for "+subject+". Delete it first to change marks.";return;
  }
  $("rfErr").textContent="";
  state.results.push({id:uid("r"),studentId:sid,exam:exam,subject:subject,marks:Math.round(marks),max:Math.round(max)});
  save();$("rfSubject").value="";$("rfMarks").value="";renderAll();
  var pct=Math.round(marks/max*100);
  msg("Result saved: "+subject+" "+marks+"/"+max+" ("+pct+"%, grade "+grade(pct)+").");
});

$("attDate").value=dOff(0);
save();renderAll();loadRoster();
