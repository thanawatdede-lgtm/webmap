var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_dataset_2_01_1 = new ol.format.GeoJSON();
var features_dataset_2_01_1 = format_dataset_2_01_1.readFeatures(json_dataset_2_01_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_dataset_2_01_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_dataset_2_01_1.addFeatures(features_dataset_2_01_1);
cluster_dataset_2_01_1 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_dataset_2_01_1
});
var lyr_dataset_2_01_1 = new ol.layer.Vector({
                declutter: false,
                source:cluster_dataset_2_01_1, 
                style: style_dataset_2_01_1,
                popuplayertitle: 'dataset_2_01',
                interactive: true,
                title: '<img src="styles/legend/dataset_2_01_1.png" /> dataset_2_01'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_dataset_2_01_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_dataset_2_01_1];
lyr_dataset_2_01_1.set('fieldAliases', {'อำเภอ': 'อำเภอ', 'ชื่อ': 'ชื่อ', 'รายละเอียด': 'รายละเอียด', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_dataset_2_01_1.set('fieldImages', {'อำเภอ': '', 'ชื่อ': '', 'รายละเอียด': '', 'Latitude': '', 'Longitude': '', });
lyr_dataset_2_01_1.set('fieldLabels', {'อำเภอ': 'inline label - always visible', 'ชื่อ': 'inline label - always visible', 'รายละเอียด': 'inline label - always visible', 'Latitude': 'inline label - always visible', 'Longitude': 'inline label - always visible', });
lyr_dataset_2_01_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});