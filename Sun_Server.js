const express = require('express'); //import express
const path = require("node:path");
var cors = require('cors'); //import cors
var nodemailer = require('nodemailer'); //import nodemailer
const Connection = require('tedious').Connection //import tedious
const Request = require('tedious').Request //import tedious
const app = express(); //define for app.use
//const rp = require('request-promise'); // import promise
var sql = require("mssql"); //import sql module
const port = 3000; // declare for later use
var fs = require('fs');
var bodyParser = require('body-parser');
//const multer = require("multer");
//const user = require('./testJS') //test import of another local file
app.use(express.json({limit: "5000mb"}));
app.use(express.urlencoded({extended : true}));
//app.use(express.bodyParser({limit: '5000mb'}));
//REQUIRED FOR TESTING WITHIN ANDROID STUDIO CHROME EMULATOR
app.use(cors());
app.use('/assets/pdf', express.static(path.join(__dirname, 'assets/pdf')));
//var upload = multer({ dest: 'uploads/' })

let config = {
    server: 'LAPTOP123\\SQLEXPRESS',
    authentication: {
        type: 'default',
        options: {
            userName: '***', // update me
            password: '***' // update me
        }
    },
    options: {
        database: 'FB_SYSTEM',
        validateBulkLoadParameters:false,
        encrypt: false,
        trustServerCertificate: true
    }
}

function isEmpty(obj) {  //simple isEmpty function
    return !Object.keys(obj).length > 3;
}
async  function  sendJson(jsonBody, storedProcedure) {
    try {
        let  pool = await  sql.connect(config);
        let  products = await  new sql.Request().input('InputJson', sql.VarChar('max'),jsonBody).execute(storedProcedure);
        return  products.recordsets;
    }
    catch (error) {
        console.log(error);
    }
}

async  function  getJson(storedProcedure) {
    try {
        let  pool = await  sql.connect(config);
        let  products = await  new sql.Request().execute(storedProcedure);
        return  products.recordsets;
    }
    catch (error) {
        console.log(error);
    }
}

app.get('*.mjs', (req, res, next) => {
  res.set('Content-Type', 'text/javascript');
  next();
});

app.get("/api/getUrunAlanlari", (req, res) => {
    console.log(req.body);
    const storedProcedureForExecute = 'dbo.Urun_Secilirse_Donulecek_Alan_Bilgileri';
    getJson(storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    })

})

app.get("/api/getGercekDepartmanlar", (req, res) => {
    console.log(req.body);
    const storedProcedureForExecute = 'dbo.Gercek_Departmanlari_Al';
    getJson(storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    })

})

app.get("/api/adminGetAllFB", (req, res) => {
    console.log(req.body);
    const storedProcedureForExecute = 'dbo.Admin_Tum_Geribildirimleri_Gor';
    getJson(storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    })

})

app.get("/api/testAPI", (req, res) => {
    console.log(req.body);
    const storedProcedureForExecute = 'dbo.testPDF';
    getJson(storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    })

})

app.get("/api/adminDigerleriAl", (req, res) => {
    console.log(req.body);
    const storedProcedureForExecute = 'dbo.Admin_Digerleri_Al';
    getJson(storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    })

})


app.get("/api/getModeller", (req, res) => {
    console.log(req.body);
    const storedProcedureForExecute = 'dbo.Urun_Secilirse_Donulecek_Model_Kodlari';
    getJson(storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    })

})

app.get("/api/adminUstlenilmisleriAl", (req, res) => {
    console.log(req.body);
    const storedProcedureForExecute = 'dbo.Admin_Ustlenilmisleri_Al';
    getJson(storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    })

})

app.get("/api/getDepartmanAlanlari", (req, res) => {
    console.log(req.body);
    const storedProcedureForExecute = 'dbo.Departman_Secilirse_Donulecek_Departman_Alanlari';
    getJson(storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    })

})

app.get("/api/geriBildirimTurleriAl", (req, res) => {
    console.log(req.body);
    const storedProcedureForExecute = 'dbo.Geribildirim_Turleri_Al';
    getJson(storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    })

})

app.get("/api/geriBildirimTurleriAlAdminDisinda", (req, res) => {
    console.log(req.body);
    const storedProcedureForExecute = 'dbo.Geribildirim_Turleri_Al_Admin_Disinda';
    getJson(storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    })

})

app.get("/api/adminExcelFiltresiz", (req, res) => {
    console.log(req.body);
    const storedProcedureForExecute = 'dbo.Admin_Excel_Icin_Detayli_GeriBildirim_Al_Filtresiz';
    getJson(storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    })

})
app.post("/api/adminExcelFiltreli", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.Admin_Excel_Icin_Detayli_GeriBildirim_Al_Filtreli'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})
app.post("/api/adminTurEkle", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.Geribildirim_Turu_Ekle'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})
app.post("/api/adminTurEditle", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.Geribildirim_Turu_Editle'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})

app.post("/api/adminTurSil", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.Geribildirim_Turu_Sil'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

}) 


app.post("/api/adminTurAktifPasif", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.Geribildirim_Turu_Aktif_Pasif'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})

app.post("/api/getSiparisNo", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.Alan_Secilirse_Donulecek_Siparis_Kodlari'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})

app.post("/api/getMagazaPersoneliScreen", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.Magaza_Personelinin_Gorecegi_Feedback'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})

app.post("/api/adminUstlenilmeSil", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.Admin_Ustlenme_Kaydi_Sil'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})

app.post("/api/magazaPersoneliSilmeButonu", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.Magaza_Personeli_Silme_Butonu'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})

app.post("/api/magazaPersoneliGeribildirimDuzenlenme", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.Magaza_Personeli_GeriBildirim_Duzenle'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})
app.post("/api/adminSecilmisAlanDuzenle", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.Admin_Alan_Degistir'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})

app.post("/api/adminYeniProblemAlaniEkle", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.Admin_Yeni_Problem_Alani_Ekleme'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})

app.post("/api/adminProblemAlaniSil", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.Admin_Problem_Alani_Sil'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})

app.post("/api/geriBildirimKisiSecimiDropdown", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.GeriBildirim_Kisi_Secmek_Icin_Dropdown'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})

app.get("/api/tumGeriBildirimleriCek", (req, res) => {
    console.log(req.body);
    const storedProcedureForExecute = 'dbo.Tum_GeriBildirimleri_Cek';
    getJson(storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    })

})

app.post("/api/geriBildirimDetayGoster", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.GeriBildirim_Detay_Goster'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})

app.post("/api/tipiDetayiAl", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.Tipi_Detayi_Goster'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})

app.post("/api/postGeriBildirim", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.Geri_Bildirim_Icine_Yaz'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})

app.post("/api/postGeriBildirimCevabi", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.GeriBildirim_Cevap_Tablosuna_Ekle'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})

app.post("/api/geribildirimCevapTaslakUpdatele", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.Geribildirim_ Cevap_Tablosunu_Updatele_Taslakli'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})



app.post("/api/geriBildirimCevabiAttachmentlar", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.GeriBildirim_Cevap_Attachment_Goster'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})

app.post("/api/postCevabiTaslakKaydetiGoruntule", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.GeriBildirim_Cevap_Taslak_Goruntule'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})

app.post("/api/postCevabiTaslakKaydet", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.GeriBildirim_Cevap_Tablosuna_Taslak_Ekle'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})

app.post("/api/checkValidLogin", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.Login_Validation_Check'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);  
        res.json(result);   
    });

})
app.post("/api/sifremiUnuttum", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.Sifre_Degistirme'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.send(result);
    });

})

app.post("/api/ustlenilmeYarat", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.Ustlenilme_Yarat_Ustlenilme_Tablosuna_Yaz'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})

app.post("/api/ustlenilmeGoster", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.Ustlenilmisleri_Goster'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})

app.post("/api/geriBildirimCevabiniGor", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.GeriBildirim_Cevap_Goster'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})


app.post("/api/geriBildirimCevabiAttachmentlar", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.GeriBildirim_Cevap_Attachment_Goster'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})

app.post("/api/ustlenilmisDetayGoster", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.Ustlenilmis_Detay_Goster'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})

app.post("/api/DepartmanGorevlisiEkrani", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.Departman_Gorevlisi_Ekraninda_Gorunecek_Feedbackler'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})

app.post("/api/geriBildirimAttachmentGoster", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.Attachment_Goster'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})

app.post("/api/geriBildirimCevabiAttachmentlari", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.Attachment_Cevap_Taslak_Goster'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})

app.post("/api/getDashboardInformation", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.Dashboard_Populate'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})

app.post("/api/adminAlanDepartmanEslemeEkleme", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.Admin_Alan_Departman_Esleme_Ekleme'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})

app.post("/api/eslenmisAlaniAl", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.Eslenmis_Alani_Al'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})

app.post("/api/adminAlanSilme", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.Admin_Alan_Silme'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})

app.post("/api/alanAktifPasif", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.Alan_Aktif_Pasif'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})

app.get("/api/adminDepartmanAlanDropdown", (req, res) => {
    console.log(req.body);
    const storedProcedureForExecute = 'dbo.Admin_Departman_Alan_Dropdown_Cekme';
    getJson(storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    })

})

app.get("/api/adminUrunAlanDropdown", (req, res) => {
    console.log(req.body);
    const storedProcedureForExecute = 'dbo.Admin_Urun_Alan_Dropdown_Cekme';
    getJson(storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    })

})

app.post("/api/adminAlanEkleme", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.Admin_Alan_Ekleme'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})

app.post("/api/adminDigerDegistir", (req,res) => {
    console.log(req.body);
    const jsonString = JSON.stringify(req.body);
    const storedProcedureForExecute = 'dbo.Admin_Diger_Degistir'
    sendJson(jsonString, storedProcedureForExecute).then(function(result){
        console.log(result);
        res.json(result);
    });

})


app.listen(3000, "0.0.0.0", () => {
    console.log(`Server running at http://localhost:${port}`)
   });