var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_BantulBaru_1 = new ol.format.GeoJSON();
var features_BantulBaru_1 = format_BantulBaru_1.readFeatures(json_BantulBaru_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BantulBaru_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BantulBaru_1.addFeatures(features_BantulBaru_1);
var lyr_BantulBaru_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BantulBaru_1, 
                style: style_BantulBaru_1,
                popuplayertitle: 'Bantul Baru',
                interactive: true,
    title: 'Bantul Baru<br />\
    <img src="styles/legend/BantulBaru_1_0.png" /> Bambanglipuro<br />\
    <img src="styles/legend/BantulBaru_1_1.png" /> Banguntapan<br />\
    <img src="styles/legend/BantulBaru_1_2.png" /> Bantul<br />\
    <img src="styles/legend/BantulBaru_1_3.png" /> Dlingo<br />\
    <img src="styles/legend/BantulBaru_1_4.png" /> Imogiri<br />\
    <img src="styles/legend/BantulBaru_1_5.png" /> Jetis<br />\
    <img src="styles/legend/BantulBaru_1_6.png" /> Kasihan<br />\
    <img src="styles/legend/BantulBaru_1_7.png" /> Kretek<br />\
    <img src="styles/legend/BantulBaru_1_8.png" /> Pajangan<br />\
    <img src="styles/legend/BantulBaru_1_9.png" /> Pandak<br />\
    <img src="styles/legend/BantulBaru_1_10.png" /> Piyungan<br />\
    <img src="styles/legend/BantulBaru_1_11.png" /> Pleret<br />\
    <img src="styles/legend/BantulBaru_1_12.png" /> Pundong<br />\
    <img src="styles/legend/BantulBaru_1_13.png" /> Sanden<br />\
    <img src="styles/legend/BantulBaru_1_14.png" /> Sedayu<br />\
    <img src="styles/legend/BantulBaru_1_15.png" /> Sewon<br />\
    <img src="styles/legend/BantulBaru_1_16.png" /> Srandakan<br />\
    <img src="styles/legend/BantulBaru_1_17.png" /> <br />' });
var format_Deleteduplicates_2 = new ol.format.GeoJSON();
var features_Deleteduplicates_2 = format_Deleteduplicates_2.readFeatures(json_Deleteduplicates_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Deleteduplicates_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Deleteduplicates_2.addFeatures(features_Deleteduplicates_2);
var lyr_Deleteduplicates_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Deleteduplicates_2, 
                style: style_Deleteduplicates_2,
                popuplayertitle: 'Delete duplicates',
                interactive: true,
                title: '<img src="styles/legend/Deleteduplicates_2.png" /> Delete duplicates'
            });
var format_KecamatanBantul_3 = new ol.format.GeoJSON();
var features_KecamatanBantul_3 = format_KecamatanBantul_3.readFeatures(json_KecamatanBantul_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KecamatanBantul_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KecamatanBantul_3.addFeatures(features_KecamatanBantul_3);
var lyr_KecamatanBantul_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KecamatanBantul_3, 
                style: style_KecamatanBantul_3,
                popuplayertitle: 'Kecamatan Bantul',
                interactive: true,
                title: '<img src="styles/legend/KecamatanBantul_3.png" /> Kecamatan Bantul'
            });

lyr_OSMStandard_0.setVisible(true);lyr_BantulBaru_1.setVisible(true);lyr_Deleteduplicates_2.setVisible(true);lyr_KecamatanBantul_3.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_BantulBaru_1,lyr_Deleteduplicates_2,lyr_KecamatanBantul_3];
lyr_BantulBaru_1.set('fieldAliases', {'WADMKC': 'WADMKC', 'Join 10-4': 'Join 10-4', 'Join 15-9': 'Join 15-9', 'Join 110-1': 'Join 110-1', 'Join 115-1': 'Join 115-1', 'Join 120-2': 'Join 120-2', 'Join 125-2': 'Join 125-2', 'Join 130-3': 'Join 130-3', 'Join 135-3': 'Join 135-3', 'Join 140-4': 'Join 140-4', 'Join 145-4': 'Join 145-4', 'Join 150-5': 'Join 150-5', 'Join 155-5': 'Join 155-5', 'Join 160-6': 'Join 160-6', 'Join 165-6': 'Join 165-6', 'Join 170-7': 'Join 170-7', 'Join 175+': 'Join 175+', 'Join 1Juml': 'Join 1Juml', });
lyr_Deleteduplicates_2.set('fieldAliases', {'fid': 'fid', 'WADMKC': 'WADMKC', 'Join 10-4': 'Join 10-4', 'Join 15-9': 'Join 15-9', 'Join 110-1': 'Join 110-1', 'Join 115-1': 'Join 115-1', 'Join 120-2': 'Join 120-2', 'Join 125-2': 'Join 125-2', 'Join 130-3': 'Join 130-3', 'Join 135-3': 'Join 135-3', 'Join 140-4': 'Join 140-4', 'Join 145-4': 'Join 145-4', 'Join 150-5': 'Join 150-5', 'Join 155-5': 'Join 155-5', 'Join 160-6': 'Join 160-6', 'Join 165-6': 'Join 165-6', 'Join 170-7': 'Join 170-7', 'Join 175+': 'Join 175+', 'Join 1Juml': 'Join 1Juml', });
lyr_KecamatanBantul_3.set('fieldAliases', {'fid': 'fid', 'WADMKC': 'Umur', 'Join 10-4': '0-4 Tahun ', 'Join 15-9': '5-9 Tahun ', 'Join 110-1': '10-14 Tahun ', 'Join 115-1': '15-19 Tahun ', 'Join 120-2': '20-24 Tahun ', 'Join 125-2': '25-29 Tahun ', 'Join 130-3': '30-34 Tahun ', 'Join 135-3': '35-39 Tahun ', 'Join 140-4': '40-44 Tahun ', 'Join 145-4': '45-49 Tahun ', 'Join 150-5': '50-54 Tahun ', 'Join 155-5': '55-59 Tahun ', 'Join 160-6': '60-64 Tahun ', 'Join 165-6': '65-69 Tahun ', 'Join 170-7': '70-75 Tahun ', 'Join 175+': '76-akhir Tahun ', 'Join 1Juml': 'total', });
lyr_BantulBaru_1.set('fieldImages', {'WADMKC': 'TextEdit', 'Join 10-4': 'Hidden', 'Join 15-9': 'Hidden', 'Join 110-1': 'Hidden', 'Join 115-1': 'Hidden', 'Join 120-2': 'Hidden', 'Join 125-2': 'Hidden', 'Join 130-3': 'Hidden', 'Join 135-3': 'Hidden', 'Join 140-4': 'Hidden', 'Join 145-4': 'Hidden', 'Join 150-5': 'Hidden', 'Join 155-5': 'Hidden', 'Join 160-6': 'Hidden', 'Join 165-6': 'Hidden', 'Join 170-7': 'Hidden', 'Join 175+': 'Hidden', 'Join 1Juml': 'Hidden', });
lyr_Deleteduplicates_2.set('fieldImages', {'fid': 'TextEdit', 'WADMKC': 'Hidden', 'Join 10-4': 'Hidden', 'Join 15-9': 'Hidden', 'Join 110-1': 'Hidden', 'Join 115-1': 'Hidden', 'Join 120-2': 'Hidden', 'Join 125-2': 'Hidden', 'Join 130-3': 'Hidden', 'Join 135-3': 'Hidden', 'Join 140-4': 'Hidden', 'Join 145-4': 'Hidden', 'Join 150-5': 'Hidden', 'Join 155-5': 'Hidden', 'Join 160-6': 'Hidden', 'Join 165-6': 'Hidden', 'Join 170-7': 'Hidden', 'Join 175+': 'Hidden', 'Join 1Juml': 'Hidden', });
lyr_KecamatanBantul_3.set('fieldImages', {'fid': 'TextEdit', 'WADMKC': 'TextEdit', 'Join 10-4': 'TextEdit', 'Join 15-9': 'TextEdit', 'Join 110-1': 'TextEdit', 'Join 115-1': 'TextEdit', 'Join 120-2': 'Hidden', 'Join 125-2': 'TextEdit', 'Join 130-3': 'Hidden', 'Join 135-3': 'Hidden', 'Join 140-4': 'TextEdit', 'Join 145-4': 'Hidden', 'Join 150-5': 'TextEdit', 'Join 155-5': 'TextEdit', 'Join 160-6': 'TextEdit', 'Join 165-6': 'TextEdit', 'Join 170-7': 'TextEdit', 'Join 175+': 'TextEdit', 'Join 1Juml': 'TextEdit', });
lyr_BantulBaru_1.set('fieldLabels', {'WADMKC': 'no label', });
lyr_Deleteduplicates_2.set('fieldLabels', {'fid': 'no label', });
lyr_KecamatanBantul_3.set('fieldLabels', {'fid': 'no label', 'WADMKC': 'inline label - visible with data', 'Join 10-4': 'inline label - always visible', 'Join 15-9': 'inline label - always visible', 'Join 110-1': 'inline label - always visible', 'Join 115-1': 'inline label - always visible', 'Join 125-2': 'inline label - always visible', 'Join 140-4': 'inline label - always visible', 'Join 150-5': 'inline label - always visible', 'Join 155-5': 'inline label - always visible', 'Join 160-6': 'inline label - always visible', 'Join 165-6': 'inline label - always visible', 'Join 170-7': 'inline label - always visible', 'Join 175+': 'inline label - always visible', 'Join 1Juml': 'inline label - always visible', });
lyr_KecamatanBantul_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});