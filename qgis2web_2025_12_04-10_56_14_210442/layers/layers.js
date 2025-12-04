var wms_layers = [];


        var lyr_ESRI_0 = new ol.layer.Tile({
            'title': 'ESRI',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/arcgis/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_faskes_1 = new ol.format.GeoJSON();
var features_faskes_1 = format_faskes_1.readFeatures(json_faskes_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_faskes_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_faskes_1.addFeatures(features_faskes_1);
var lyr_faskes_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_faskes_1, 
                style: style_faskes_1,
                popuplayertitle: 'faskes',
                interactive: true,
    title: 'faskes<br />\
    <img src="styles/legend/faskes_1_0.png" /> Puskesmas<br />\
    <img src="styles/legend/faskes_1_1.png" /> Puskesmas TB Timur<br />\
    <img src="styles/legend/faskes_1_2.png" /> RS DKT Bandar Lampung<br />\
    <img src="styles/legend/faskes_1_3.png" /> RSB Anugrah Medika<br />\
    <img src="styles/legend/faskes_1_4.png" /> RSIA Belleza<br />\
    <img src="styles/legend/faskes_1_5.png" /> RSIA Bunda Asy Syifa<br />\
    <img src="styles/legend/faskes_1_6.png" /> RSIA Mutiara Putri<br />\
    <img src="styles/legend/faskes_1_7.png" /> RSIA Puri Betik Hati<br />\
    <img src="styles/legend/faskes_1_8.png" /> RSIA Restu Bunda<br />\
    <img src="styles/legend/faskes_1_9.png" /> RSIA Santa Ana<br />\
    <img src="styles/legend/faskes_1_10.png" /> RSIA Sinta<br />\
    <img src="styles/legend/faskes_1_11.png" /> RSM Permana Sari<br />\
    <img src="styles/legend/faskes_1_12.png" /> RSU Advent<br />\
    <img src="styles/legend/faskes_1_13.png" /> RSU Bhayangkara Polda Lampung<br />\
    <img src="styles/legend/faskes_1_14.png" /> RSU Bumi Waras<br />\
    <img src="styles/legend/faskes_1_15.png" /> RSU Graha Husada<br />\
    <img src="styles/legend/faskes_1_16.png" /> RSU Immanuel<br />\
    <img src="styles/legend/faskes_1_17.png" /> RSU Pertamina Bintang Amin<br />\
    <img src="styles/legend/faskes_1_18.png" /> RSU Urip Sumoharjo<br />\
    <img src="styles/legend/faskes_1_19.png" /> RSUD (Kota) Dadi Tjokrodipo<br />\
    <img src="styles/legend/faskes_1_20.png" /> RSUD (Provinsi) Dr.H.Abdul Moeloek<br />\
    <img src="styles/legend/faskes_1_21.png" /> Rumah Sakit<br />\
    <img src="styles/legend/faskes_1_22.png" /> <br />' });

lyr_ESRI_0.setVisible(true);lyr_faskes_1.setVisible(true);
var layersList = [lyr_ESRI_0,lyr_faskes_1];
lyr_faskes_1.set('fieldAliases', {'JENIS_UTAM': 'JENIS_UTAM', 'JENIS': 'JENIS', 'KEG_OBJ': 'KEG_OBJ', 'TOPONIM': 'TOPONIM', 'SUMBER': 'SUMBER', 'Toponim_1': 'Toponim_1', });
lyr_faskes_1.set('fieldImages', {'JENIS_UTAM': 'TextEdit', 'JENIS': 'TextEdit', 'KEG_OBJ': 'TextEdit', 'TOPONIM': 'TextEdit', 'SUMBER': 'TextEdit', 'Toponim_1': 'TextEdit', });
lyr_faskes_1.set('fieldLabels', {'JENIS_UTAM': 'no label', 'JENIS': 'no label', 'KEG_OBJ': 'no label', 'TOPONIM': 'inline label - visible with data', 'SUMBER': 'no label', 'Toponim_1': 'no label', });
lyr_faskes_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});