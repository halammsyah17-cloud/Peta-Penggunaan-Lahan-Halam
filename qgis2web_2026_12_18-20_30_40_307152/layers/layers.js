var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_PenggunaanLahanPadang_1 = new ol.format.GeoJSON();
var features_PenggunaanLahanPadang_1 = format_PenggunaanLahanPadang_1.readFeatures(json_PenggunaanLahanPadang_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PenggunaanLahanPadang_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PenggunaanLahanPadang_1.addFeatures(features_PenggunaanLahanPadang_1);
var lyr_PenggunaanLahanPadang_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PenggunaanLahanPadang_1, 
                style: style_PenggunaanLahanPadang_1,
                popuplayertitle: 'Penggunaan Lahan Padang',
                interactive: true,
    title: 'Penggunaan Lahan Padang<br />\
    <img src="styles/legend/PenggunaanLahanPadang_1_0.png" /> <br />\
    <img src="styles/legend/PenggunaanLahanPadang_1_1.png" /> Hutan<br />\
    <img src="styles/legend/PenggunaanLahanPadang_1_2.png" /> Kebun<br />\
    <img src="styles/legend/PenggunaanLahanPadang_1_3.png" /> Ladang<br />\
    <img src="styles/legend/PenggunaanLahanPadang_1_4.png" /> Lahan Kosong<br />\
    <img src="styles/legend/PenggunaanLahanPadang_1_5.png" /> Pasir<br />\
    <img src="styles/legend/PenggunaanLahanPadang_1_6.png" /> Permukiman<br />\
    <img src="styles/legend/PenggunaanLahanPadang_1_7.png" /> Sawah<br />\
    <img src="styles/legend/PenggunaanLahanPadang_1_8.png" /> Tanah olah<br />\
    <img src="styles/legend/PenggunaanLahanPadang_1_9.png" /> Tanah Kosong<br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_PenggunaanLahanPadang_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_PenggunaanLahanPadang_1];
lyr_PenggunaanLahanPadang_1.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'ttpan lahn': 'ttpan lahn', 'Nilai CP': 'Nilai CP', });
lyr_PenggunaanLahanPadang_1.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'ttpan lahn': 'TextEdit', 'Nilai CP': 'TextEdit', });
lyr_PenggunaanLahanPadang_1.set('fieldLabels', {'fid': 'inline label - always visible', 'id': 'inline label - always visible', 'ttpan lahn': 'inline label - always visible', 'Nilai CP': 'inline label - always visible', });
lyr_PenggunaanLahanPadang_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});