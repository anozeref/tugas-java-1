do {
    var nilai = prompt("Masukkan Nilai siswa (1-10)");
    if (nilai === null);
    if (nilai >= 6) {
        var x=0
        while(x<1){
        alert("Lulus");
        x++;}
    } else {
        for(x=0;x<1;x++){
        alert("Remedial");}
    }
} while (confirm("Apakah Anda ingin mengulang proses?"));