ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3857").setExtent([4725178.970809, -1406857.521877, 5045609.948785, -1242487.336254]);
var wms_layers = [];

var format_Iles_0 = new ol.format.GeoJSON();
var features_Iles_0 = format_Iles_0.readFeatures(json_Iles_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Iles_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Iles_0.addFeatures(features_Iles_0);
var lyr_Iles_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Iles_0, 
                style: style_Iles_0,
                popuplayertitle: 'Iles',
                interactive: true,
                title: '<img src="styles/legend/Iles_0.png" /> Iles'
            });
var format_Grande_Comore_Courbes_Niveau_1 = new ol.format.GeoJSON();
var features_Grande_Comore_Courbes_Niveau_1 = format_Grande_Comore_Courbes_Niveau_1.readFeatures(json_Grande_Comore_Courbes_Niveau_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Grande_Comore_Courbes_Niveau_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Grande_Comore_Courbes_Niveau_1.addFeatures(features_Grande_Comore_Courbes_Niveau_1);
var lyr_Grande_Comore_Courbes_Niveau_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Grande_Comore_Courbes_Niveau_1, 
                style: style_Grande_Comore_Courbes_Niveau_1,
                popuplayertitle: 'Grande_Comore_Courbes_Niveau',
                interactive: true,
    title: 'Grande_Comore_Courbes_Niveau<br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_0.png" />  0.0 - 9.2 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_1.png" />  9.2 - 18.4 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_2.png" />  18.4 - 27.5 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_3.png" />  27.5 - 36.7 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_4.png" />  36.7 - 45.9 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_5.png" />  45.9 - 55.1 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_6.png" />  55.1 - 64.2 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_7.png" />  64.2 - 73.4 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_8.png" />  73.4 - 82.6 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_9.png" />  82.6 - 91.8 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_10.png" />  91.8 - 100.9 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_11.png" />  100.9 - 110.1 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_12.png" />  110.1 - 119.3 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_13.png" />  119.3 - 128.5 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_14.png" />  128.5 - 137.6 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_15.png" />  137.6 - 146.8 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_16.png" />  146.8 - 156.0 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_17.png" />  156.0 - 165.2 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_18.png" />  165.2 - 174.4 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_19.png" />  174.4 - 183.5 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_20.png" />  183.5 - 192.7 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_21.png" />  192.7 - 201.9 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_22.png" />  201.9 - 211.1 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_23.png" />  211.1 - 220.2 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_24.png" />  220.2 - 229.4 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_25.png" />  229.4 - 238.6 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_26.png" />  238.6 - 247.8 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_27.png" />  247.8 - 256.9 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_28.png" />  256.9 - 266.1 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_29.png" />  266.1 - 275.3 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_30.png" />  275.3 - 284.5 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_31.png" />  284.5 - 293.6 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_32.png" />  293.6 - 302.8 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_33.png" />  302.8 - 312.0 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_34.png" />  312.0 - 321.2 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_35.png" />  321.2 - 330.4 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_36.png" />  330.4 - 339.5 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_37.png" />  339.5 - 348.7 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_38.png" />  348.7 - 357.9 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_39.png" />  357.9 - 367.1 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_40.png" />  367.1 - 376.2 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_41.png" />  376.2 - 385.4 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_42.png" />  385.4 - 394.6 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_43.png" />  394.6 - 403.8 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_44.png" />  403.8 - 412.9 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_45.png" />  412.9 - 422.1 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_46.png" />  422.1 - 431.3 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_47.png" />  431.3 - 440.5 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_48.png" />  440.5 - 449.6 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_49.png" />  449.6 - 458.8 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_50.png" />  458.8 - 468.0 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_51.png" />  468.0 - 477.2 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_52.png" />  477.2 - 486.4 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_53.png" />  486.4 - 495.5 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_54.png" />  495.5 - 504.7 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_55.png" />  504.7 - 513.9 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_56.png" />  513.9 - 523.1 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_57.png" />  523.1 - 532.2 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_58.png" />  532.2 - 541.4 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_59.png" />  541.4 - 550.6 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_60.png" />  550.6 - 559.8 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_61.png" />  559.8 - 568.9 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_62.png" />  568.9 - 578.1 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_63.png" />  578.1 - 587.3 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_64.png" />  587.3 - 596.5 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_65.png" />  596.5 - 605.6 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_66.png" />  605.6 - 614.8 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_67.png" />  614.8 - 624.0 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_68.png" />  624.0 - 633.2 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_69.png" />  633.2 - 642.4 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_70.png" />  642.4 - 651.5 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_71.png" />  651.5 - 660.7 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_72.png" />  660.7 - 669.9 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_73.png" />  669.9 - 679.1 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_74.png" />  679.1 - 688.2 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_75.png" />  688.2 - 697.4 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_76.png" />  697.4 - 706.6 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_77.png" />  706.6 - 715.8 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_78.png" />  715.8 - 724.9 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_79.png" />  724.9 - 734.1 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_80.png" />  734.1 - 743.3 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_81.png" />  743.3 - 752.5 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_82.png" />  752.5 - 761.6 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_83.png" />  761.6 - 770.8 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_84.png" />  770.8 - 780.0 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_85.png" />  780.0 - 789.2 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_86.png" />  789.2 - 798.4 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_87.png" />  798.4 - 807.5 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_88.png" />  807.5 - 816.7 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_89.png" />  816.7 - 825.9 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_90.png" />  825.9 - 835.1 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_91.png" />  835.1 - 844.2 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_92.png" />  844.2 - 853.4 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_93.png" />  853.4 - 862.6 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_94.png" />  862.6 - 871.8 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_95.png" />  871.8 - 880.9 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_96.png" />  880.9 - 890.1 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_97.png" />  890.1 - 899.3 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_98.png" />  899.3 - 908.5 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_99.png" />  908.5 - 917.6 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_100.png" />  917.6 - 926.8 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_101.png" />  926.8 - 936.0 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_102.png" />  936.0 - 945.2 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_103.png" />  945.2 - 954.4 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_104.png" />  954.4 - 963.5 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_105.png" />  963.5 - 972.7 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_106.png" />  972.7 - 981.9 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_107.png" />  981.9 - 991.1 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_108.png" />  991.1 - 1000.2 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_109.png" />  1000.2 - 1009.4 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_110.png" />  1009.4 - 1018.6 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_111.png" />  1018.6 - 1027.8 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_112.png" />  1027.8 - 1036.9 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_113.png" />  1036.9 - 1046.1 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_114.png" />  1046.1 - 1055.3 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_115.png" />  1055.3 - 1064.5 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_116.png" />  1064.5 - 1073.6 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_117.png" />  1073.6 - 1082.8 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_118.png" />  1082.8 - 1092.0 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_119.png" />  1092.0 - 1101.2 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_120.png" />  1101.2 - 1110.4 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_121.png" />  1110.4 - 1119.5 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_122.png" />  1119.5 - 1128.7 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_123.png" />  1128.7 - 1137.9 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_124.png" />  1137.9 - 1147.1 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_125.png" />  1147.1 - 1156.2 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_126.png" />  1156.2 - 1165.4 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_127.png" />  1165.4 - 1174.6 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_128.png" />  1174.6 - 1183.8 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_129.png" />  1183.8 - 1192.9 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_130.png" />  1192.9 - 1202.1 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_131.png" />  1202.1 - 1211.3 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_132.png" />  1211.3 - 1220.5 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_133.png" />  1220.5 - 1229.6 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_134.png" />  1229.6 - 1238.8 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_135.png" />  1238.8 - 1248.0 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_136.png" />  1248.0 - 1257.2 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_137.png" />  1257.2 - 1266.4 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_138.png" />  1266.4 - 1275.5 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_139.png" />  1275.5 - 1284.7 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_140.png" />  1284.7 - 1293.9 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_141.png" />  1293.9 - 1303.1 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_142.png" />  1303.1 - 1312.2 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_143.png" />  1312.2 - 1321.4 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_144.png" />  1321.4 - 1330.6 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_145.png" />  1330.6 - 1339.8 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_146.png" />  1339.8 - 1348.9 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_147.png" />  1348.9 - 1358.1 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_148.png" />  1358.1 - 1367.3 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_149.png" />  1367.3 - 1376.5 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_150.png" />  1376.5 - 1385.6 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_151.png" />  1385.6 - 1394.8 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_152.png" />  1394.8 - 1404.0 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_153.png" />  1404.0 - 1413.2 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_154.png" />  1413.2 - 1422.4 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_155.png" />  1422.4 - 1431.5 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_156.png" />  1431.5 - 1440.7 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_157.png" />  1440.7 - 1449.9 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_158.png" />  1449.9 - 1459.1 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_159.png" />  1459.1 - 1468.2 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_160.png" />  1468.2 - 1477.4 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_161.png" />  1477.4 - 1486.6 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_162.png" />  1486.6 - 1495.8 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_163.png" />  1495.8 - 1504.9 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_164.png" />  1504.9 - 1514.1 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_165.png" />  1514.1 - 1523.3 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_166.png" />  1523.3 - 1532.5 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_167.png" />  1532.5 - 1541.6 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_168.png" />  1541.6 - 1550.8 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_169.png" />  1550.8 - 1560.0 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_170.png" />  1560.0 - 1569.2 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_171.png" />  1569.2 - 1578.4 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_172.png" />  1578.4 - 1587.5 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_173.png" />  1587.5 - 1596.7 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_174.png" />  1596.7 - 1605.9 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_175.png" />  1605.9 - 1615.1 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_176.png" />  1615.1 - 1624.2 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_177.png" />  1624.2 - 1633.4 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_178.png" />  1633.4 - 1642.6 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_179.png" />  1642.6 - 1651.8 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_180.png" />  1651.8 - 1660.9 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_181.png" />  1660.9 - 1670.1 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_182.png" />  1670.1 - 1679.3 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_183.png" />  1679.3 - 1688.5 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_184.png" />  1688.5 - 1697.6 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_185.png" />  1697.6 - 1706.8 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_186.png" />  1706.8 - 1716.0 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_187.png" />  1716.0 - 1725.2 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_188.png" />  1725.2 - 1734.4 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_189.png" />  1734.4 - 1743.5 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_190.png" />  1743.5 - 1752.7 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_191.png" />  1752.7 - 1761.9 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_192.png" />  1761.9 - 1771.1 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_193.png" />  1771.1 - 1780.2 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_194.png" />  1780.2 - 1789.4 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_195.png" />  1789.4 - 1798.6 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_196.png" />  1798.6 - 1807.8 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_197.png" />  1807.8 - 1816.9 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_198.png" />  1816.9 - 1826.1 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_199.png" />  1826.1 - 1835.3 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_200.png" />  1835.3 - 1844.5 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_201.png" />  1844.5 - 1853.6 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_202.png" />  1853.6 - 1862.8 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_203.png" />  1862.8 - 1872.0 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_204.png" />  1872.0 - 1881.2 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_205.png" />  1881.2 - 1890.4 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_206.png" />  1890.4 - 1899.5 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_207.png" />  1899.5 - 1908.7 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_208.png" />  1908.7 - 1917.9 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_209.png" />  1917.9 - 1927.1 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_210.png" />  1927.1 - 1936.2 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_211.png" />  1936.2 - 1945.4 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_212.png" />  1945.4 - 1954.6 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_213.png" />  1954.6 - 1963.8 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_214.png" />  1963.8 - 1972.9 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_215.png" />  1972.9 - 1982.1 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_216.png" />  1982.1 - 1991.3 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_217.png" />  1991.3 - 2000.5 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_218.png" />  2000.5 - 2009.6 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_219.png" />  2009.6 - 2018.8 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_220.png" />  2018.8 - 2028.0 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_221.png" />  2028.0 - 2037.2 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_222.png" />  2037.2 - 2046.4 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_223.png" />  2046.4 - 2055.5 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_224.png" />  2055.5 - 2064.7 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_225.png" />  2064.7 - 2073.9 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_226.png" />  2073.9 - 2083.1 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_227.png" />  2083.1 - 2092.2 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_228.png" />  2092.2 - 2101.4 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_229.png" />  2101.4 - 2110.6 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_230.png" />  2110.6 - 2119.8 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_231.png" />  2119.8 - 2128.9 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_232.png" />  2128.9 - 2138.1 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_233.png" />  2138.1 - 2147.3 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_234.png" />  2147.3 - 2156.5 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_235.png" />  2156.5 - 2165.6 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_236.png" />  2165.6 - 2174.8 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_237.png" />  2174.8 - 2184.0 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_238.png" />  2184.0 - 2193.2 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_239.png" />  2193.2 - 2202.4 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_240.png" />  2202.4 - 2211.5 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_241.png" />  2211.5 - 2220.7 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_242.png" />  2220.7 - 2229.9 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_243.png" />  2229.9 - 2239.1 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_244.png" />  2239.1 - 2248.2 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_245.png" />  2248.2 - 2257.4 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_246.png" />  2257.4 - 2266.6 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_247.png" />  2266.6 - 2275.8 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_248.png" />  2275.8 - 2284.9 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_249.png" />  2284.9 - 2294.1 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_250.png" />  2294.1 - 2303.3 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_251.png" />  2303.3 - 2312.5 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_252.png" />  2312.5 - 2321.6 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_253.png" />  2321.6 - 2330.8 <br />\
    <img src="styles/legend/Grande_Comore_Courbes_Niveau_1_254.png" />  2330.8 - 2340.0 <br />' });
var format_Grande_Comore_Routes_2 = new ol.format.GeoJSON();
var features_Grande_Comore_Routes_2 = format_Grande_Comore_Routes_2.readFeatures(json_Grande_Comore_Routes_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Grande_Comore_Routes_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Grande_Comore_Routes_2.addFeatures(features_Grande_Comore_Routes_2);
var lyr_Grande_Comore_Routes_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Grande_Comore_Routes_2, 
                style: style_Grande_Comore_Routes_2,
                popuplayertitle: 'Grande_Comore_Routes',
                interactive: true,
    title: 'Grande_Comore_Routes<br />\
    <img src="styles/legend/Grande_Comore_Routes_2_0.png" /> primary<br />\
    <img src="styles/legend/Grande_Comore_Routes_2_1.png" /> secondary<br />\
    <img src="styles/legend/Grande_Comore_Routes_2_2.png" /> tertiary<br />\
    <img src="styles/legend/Grande_Comore_Routes_2_3.png" /> residential<br />\
    <img src="styles/legend/Grande_Comore_Routes_2_4.png" /> service<br />\
    <img src="styles/legend/Grande_Comore_Routes_2_5.png" /> track<br />\
    <img src="styles/legend/Grande_Comore_Routes_2_6.png" /> path<br />\
    <img src="styles/legend/Grande_Comore_Routes_2_7.png" /> unclassified<br />\
    <img src="styles/legend/Grande_Comore_Routes_2_8.png" /> <br />' });
var format_Grande_Comore_Toponymes_3 = new ol.format.GeoJSON();
var features_Grande_Comore_Toponymes_3 = format_Grande_Comore_Toponymes_3.readFeatures(json_Grande_Comore_Toponymes_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Grande_Comore_Toponymes_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Grande_Comore_Toponymes_3.addFeatures(features_Grande_Comore_Toponymes_3);
var lyr_Grande_Comore_Toponymes_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Grande_Comore_Toponymes_3, 
                style: style_Grande_Comore_Toponymes_3,
                popuplayertitle: 'Grande_Comore_Toponymes',
                interactive: true,
                title: '<img src="styles/legend/Grande_Comore_Toponymes_3.png" /> Grande_Comore_Toponymes'
            });
var format_Points_localisation_4 = new ol.format.GeoJSON();
var features_Points_localisation_4 = format_Points_localisation_4.readFeatures(json_Points_localisation_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Points_localisation_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Points_localisation_4.addFeatures(features_Points_localisation_4);
cluster_Points_localisation_4 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_Points_localisation_4
});
var lyr_Points_localisation_4 = new ol.layer.Vector({
                declutter: false,
                source:cluster_Points_localisation_4, 
                style: style_Points_localisation_4,
                popuplayertitle: 'Points_localisation',
                interactive: true,
                title: '<img src="styles/legend/Points_localisation_4.png" /> Points_localisation'
            });
var format_Parcelles_5 = new ol.format.GeoJSON();
var features_Parcelles_5 = format_Parcelles_5.readFeatures(json_Parcelles_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Parcelles_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Parcelles_5.addFeatures(features_Parcelles_5);
var lyr_Parcelles_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Parcelles_5, 
                style: style_Parcelles_5,
                popuplayertitle: 'Parcelles',
                interactive: true,
                title: '<img src="styles/legend/Parcelles_5.png" /> Parcelles'
            });

lyr_Iles_0.setVisible(true);lyr_Grande_Comore_Courbes_Niveau_1.setVisible(true);lyr_Grande_Comore_Routes_2.setVisible(true);lyr_Grande_Comore_Toponymes_3.setVisible(true);lyr_Points_localisation_4.setVisible(true);lyr_Parcelles_5.setVisible(true);
var layersList = [lyr_Iles_0,lyr_Grande_Comore_Courbes_Niveau_1,lyr_Grande_Comore_Routes_2,lyr_Grande_Comore_Toponymes_3,lyr_Points_localisation_4,lyr_Parcelles_5];
lyr_Iles_0.set('fieldAliases', {'adm1_name': 'adm1_name', 'adm1_name1': 'adm1_name1', 'adm1_name2': 'adm1_name2', 'adm1_name3': 'adm1_name3', 'adm1_pcode': 'adm1_pcode', 'adm0_name': 'adm0_name', 'adm0_name1': 'adm0_name1', 'adm0_name2': 'adm0_name2', 'adm0_name3': 'adm0_name3', 'adm0_pcode': 'adm0_pcode', 'valid_on': 'valid_on', 'valid_to': 'valid_to', 'area_sqkm': 'area_sqkm', 'version': 'version', 'lang': 'lang', 'lang1': 'lang1', 'lang2': 'lang2', 'lang3': 'lang3', 'adm1_ref_n': 'adm1_ref_n', 'center_lat': 'center_lat', 'center_lon': 'center_lon', });
lyr_Grande_Comore_Courbes_Niveau_1.set('fieldAliases', {'ELEVATION': 'ELEVATION', 'id': 'id', });
lyr_Grande_Comore_Routes_2.set('fieldAliases', {'osm_id': 'osm_id', 'name': 'name', 'highway': 'highway', });
lyr_Grande_Comore_Toponymes_3.set('fieldAliases', {'osm_id': 'osm_id', 'name': 'name', 'Type': 'Type', });
lyr_Points_localisation_4.set('fieldAliases', {'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'Type': 'Type', 'Surface': 'Surface', 'Perimetre': 'Perimetre', 'Lieu': 'Lieu', 'Nom': 'Nom', 'Telephone': 'Telephone', 'Technicien': 'Technicien', 'code': 'code', 'X': 'X', 'Y': 'Y', 'ORIG_FID': 'ORIG_FID', });
lyr_Parcelles_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'Type': 'Type', 'Surface': 'Surface', 'Perimetre': 'Perimetre', 'Lieu': 'Lieu', 'Nom': 'Nom', 'Telephone': 'Telephone', 'Technicien': 'Technicien', 'code': 'code', 'X': 'X', 'Y': 'Y', });
lyr_Iles_0.set('fieldImages', {'adm1_name': 'TextEdit', 'adm1_name1': 'TextEdit', 'adm1_name2': 'TextEdit', 'adm1_name3': 'TextEdit', 'adm1_pcode': 'TextEdit', 'adm0_name': 'TextEdit', 'adm0_name1': 'TextEdit', 'adm0_name2': 'TextEdit', 'adm0_name3': 'TextEdit', 'adm0_pcode': 'TextEdit', 'valid_on': 'DateTime', 'valid_to': 'DateTime', 'area_sqkm': 'TextEdit', 'version': 'TextEdit', 'lang': 'TextEdit', 'lang1': 'TextEdit', 'lang2': 'TextEdit', 'lang3': 'TextEdit', 'adm1_ref_n': 'TextEdit', 'center_lat': 'TextEdit', 'center_lon': 'TextEdit', });
lyr_Grande_Comore_Courbes_Niveau_1.set('fieldImages', {'ELEVATION': '', 'id': '', });
lyr_Grande_Comore_Routes_2.set('fieldImages', {'osm_id': 'TextEdit', 'name': 'TextEdit', 'highway': 'TextEdit', });
lyr_Grande_Comore_Toponymes_3.set('fieldImages', {'osm_id': '', 'name': '', 'Type': '', });
lyr_Points_localisation_4.set('fieldImages', {'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'Type': 'TextEdit', 'Surface': 'TextEdit', 'Perimetre': 'TextEdit', 'Lieu': 'TextEdit', 'Nom': 'TextEdit', 'Telephone': 'TextEdit', 'Technicien': 'TextEdit', 'code': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'ORIG_FID': 'TextEdit', });
lyr_Parcelles_5.set('fieldImages', {'OBJECTID': '', 'Shape_Leng': '', 'Shape_Area': '', 'Type': '', 'Surface': '', 'Perimetre': '', 'Lieu': '', 'Nom': '', 'Telephone': '', 'Technicien': '', 'code': '', 'X': '', 'Y': '', });
lyr_Iles_0.set('fieldLabels', {'adm1_name': 'no label', 'adm1_name1': 'no label', 'adm1_name2': 'no label', 'adm1_name3': 'no label', 'adm1_pcode': 'no label', 'adm0_name': 'no label', 'adm0_name1': 'no label', 'adm0_name2': 'no label', 'adm0_name3': 'no label', 'adm0_pcode': 'no label', 'valid_on': 'no label', 'valid_to': 'no label', 'area_sqkm': 'no label', 'version': 'no label', 'lang': 'no label', 'lang1': 'no label', 'lang2': 'no label', 'lang3': 'no label', 'adm1_ref_n': 'no label', 'center_lat': 'no label', 'center_lon': 'no label', });
lyr_Grande_Comore_Courbes_Niveau_1.set('fieldLabels', {'ELEVATION': 'no label', 'id': 'no label', });
lyr_Grande_Comore_Routes_2.set('fieldLabels', {'osm_id': 'no label', 'name': 'no label', 'highway': 'no label', });
lyr_Grande_Comore_Toponymes_3.set('fieldLabels', {'osm_id': 'no label', 'name': 'no label', 'Type': 'no label', });
lyr_Points_localisation_4.set('fieldLabels', {'Shape_Leng': 'inline label - always visible', 'Shape_Area': 'inline label - always visible', 'Type': 'inline label - always visible', 'Surface': 'inline label - always visible', 'Perimetre': 'inline label - always visible', 'Lieu': 'inline label - always visible', 'Nom': 'inline label - always visible', 'Telephone': 'inline label - always visible', 'Technicien': 'inline label - always visible', 'code': 'inline label - always visible', 'X': 'inline label - always visible', 'Y': 'inline label - always visible', 'ORIG_FID': 'inline label - always visible', });
lyr_Parcelles_5.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'Shape_Leng': 'inline label - always visible', 'Shape_Area': 'inline label - always visible', 'Type': 'inline label - always visible', 'Surface': 'inline label - always visible', 'Perimetre': 'inline label - always visible', 'Lieu': 'inline label - always visible', 'Nom': 'inline label - always visible', 'Telephone': 'inline label - always visible', 'Technicien': 'inline label - always visible', 'code': 'inline label - always visible', 'X': 'inline label - always visible', 'Y': 'inline label - always visible', });
lyr_Parcelles_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});