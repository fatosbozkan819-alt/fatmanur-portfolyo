$(function () {

    // KAHVE KÖŞESİ SEPETİ

    let adet = 0;
    let toplam = 0;

    function guncelle() {
        $('#adet').text(adet);
        $('#toplam').text(toplam);
    }

    $('.ekle').on('click', function () {

        const kart = $(this).closest('.kart');

        kart.addClass('secili');

        adet++;

        toplam += kart.data('fiyat');

        guncelle();

    });


    $('#temizle').on('click', function () {

        adet = 0;

        toplam = 0;

        $('.kart').removeClass('secili');

        guncelle();

    });



    // SİPARİŞ NOTLARI

    function say() {

        const toplam = $('#liste li').length;

        const biten = $('#liste li.bitti').length;

        $('#toplamNot').text(toplam);

        $('#kalan').text(toplam - biten);

    }


    // Not ekleme

    $('#form').on('submit', function (olay) {

        olay.preventDefault();

        const metin = $('#yeni').val().trim();

        if (metin === '') {

            $('#uyari').slideDown(200).delay(1500).slideUp(200);

            return;

        }

        const satir = $('<li></li>');

        satir.append($('<span class="metin"></span>').text(metin));

        satir.append('<button type="button" class="sil">Sil</button>');

        satir.hide().appendTo('#liste').slideDown(200);

        $('#yeni').val('').focus();

        say();

    });


    // Notu tamamlama

    $('#liste').on('click', '.metin', function () {

        $(this).closest('li').toggleClass('bitti');

        say();

    });


    // Notu silme

    $('#liste').on('click', '.sil', function () {

        $(this).closest('li').slideUp(200, function () {

            $(this).remove();

            say();

        });

    });

});