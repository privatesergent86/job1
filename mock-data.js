// Fake data used while USE_MOCK is true. Same shape the real API should return.
HR.mock = {
  attendance: [
    {id:1,name:"Amina Wanjiru",dept:"Finance",in:"07:52",out:"17:03"},
    {id:2,name:"Brian Otieno",dept:"Sales",in:"08:05",out:"17:10"},
    {id:3,name:"Cynthia Mutua",dept:"HR",in:"07:58",out:"16:55"},
    {id:4,name:"Daniel Kipchirchir",dept:"IT",in:"08:32",out:"17:40"},
    {id:5,name:"Esther Njeri",dept:"Finance",in:"07:45",out:"17:00"},
    {id:6,name:"Faith Achieng",dept:"Sales",in:"08:20",out:"17:15"},
    {id:7,name:"George Kamau",dept:"IT",in:"08:00",out:null},
    {id:8,name:"Hassan Abdi",dept:"Operations",in:null,out:null},
    {id:9,name:"Irene Chebet",dept:"HR",in:"07:50",out:"17:30"},
    {id:10,name:"James Mwangi",dept:"Operations",in:"08:47",out:"18:02"},
    {id:11,name:"Lucy Wambui",dept:"Sales",in:"08:10",out:"17:05"},
    {id:12,name:"Peter Ouma",dept:"Operations",in:"07:55",out:null}
  ],
  weekly: [
    {day:"Mon",present:10,late:1,absent:1},
    {day:"Tue",present:7,late:2,absent:3},
    {day:"Wed",present:9,late:1,absent:2},
    {day:"Thu",present:6,late:3,absent:3},
    {day:"Fri",present:8,late:1,absent:3}
  ]
};
