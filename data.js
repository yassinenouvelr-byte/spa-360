var APP_DATA = {
  "scenes": [
    {
      "id": "0-poste-coiffure",
      "name": "POSTE COIFFURE",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.123657545759034,
          "pitch": 0.1414923070220322,
          "rotation": 0,
          "target": "1-hall-cabines"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-hall-cabines",
      "name": "HALL CABINES",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 3.1049620231601587,
          "pitch": 0.04806021650797909,
          "rotation": 0,
          "target": "0-poste-coiffure"
        },
        {
          "yaw": 0.9405559347684065,
          "pitch": -0.1239280929900346,
          "rotation": 2.356194490192345,
          "target": "2-cabine---1-"
        },
        {
          "yaw": 0.2878123525370455,
          "pitch": -0.0841742963820149,
          "rotation": 1.5707963267948966,
          "target": "3-cabine---2-"
        },
        {
          "yaw": 0.18384372262770654,
          "pitch": -0.07364829737855061,
          "rotation": 1.5707963267948966,
          "target": "4-cabine---3-"
        },
        {
          "yaw": -0.008793926324306867,
          "pitch": -0.04658738135653451,
          "rotation": 4.71238898038469,
          "target": "5-cabine---4-"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-cabine---1-",
      "name": "CABINE  -1-",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -3.1008443624962254,
          "pitch": -0.005911041140251427,
          "rotation": 1.5707963267948966,
          "target": "1-hall-cabines"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-cabine---2-",
      "name": "CABINE  -2-",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.8338483800408643,
          "pitch": 0.04712056071210391,
          "rotation": 1.5707963267948966,
          "target": "1-hall-cabines"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-cabine---3-",
      "name": "CABINE  -3-",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.292040287088292,
          "pitch": 0.018787871202965434,
          "rotation": 4.71238898038469,
          "target": "1-hall-cabines"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-cabine---4-",
      "name": "CABINE  -4-",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.666995683990411,
          "pitch": 0.010389157490216405,
          "rotation": 4.71238898038469,
          "target": "1-hall-cabines"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
