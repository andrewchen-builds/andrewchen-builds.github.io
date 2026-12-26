window.portfolio = {
  "categories": [
    "All",
    "Build Teams",
    "Classes",
    "Research",
    "For Fun"
  ],
  "projects": [
    {
      "id": "2007",
      "title": "Competition Robot",
      "label": "MIT 2.007",
      "category": "Classes",
      "cover": [
        "2007-0.jpg",
        "My mobile scissor lift and controller at the 2.007 competition."
      ],
      "summary": "I designed a folding scissor lift to fit inside a 12 × 12 × 16-inch starting box.",
      "heading": "A mobile scissor lift",
      "role": "Individual project · Design and Manufacturing I",
      "intro": "I designed, machined, and tested a robot for MIT’s 2.007 competition. The challenge was to fit a mechanism tall enough to lift a trophy into a box just 16 inches high.",
      "sections": [
        {
          "title": "Choosing a strategy",
          "text": [
            "With 90 seconds of manual control, I compared possible scoring routes by estimating the time and points for each task. My first plan split the work between two robots. As fabrication progressed, I narrowed the scope to a single robot."
          ],
          "photos": [
            [
              "2007-3.png",
              "Initial scoring plan. The points shown are estimates."
            ]
          ],
          "link": [
            "Compare the scoring strategies",
            "https://docs.google.com/spreadsheets/d/1eqxZ1Fl86MR7OaFA-UdOHuVaZH39leED7bCI7fJ4qVM/edit?gid=1315537835#gid=1315537835"
          ]
        },
        {
          "title": "Fitting the lift inside the robot",
          "text": [
            "Four gearmotors and four servos had to cover every function. I wanted a single actuator to drive the lift, with enough force to start moving under load. I compared a cam, pulley elevator, rack and pinion, four-bar linkage, and scissor lift.",
            "The scissor lift offered the best combination of reach and compact storage. Its biggest challenges were stability and the force required to start lifting from a shallow angle."
          ],
          "photos": [
            [
              "2007-4.jpg",
              "Weighted decision matrix for the five lifting concepts."
            ]
          ]
        },
        {
          "title": "From CAD to a powered prototype",
          "text": [
            "I linked rail lengths, fastener spacing, and platform dimensions to the link length in Onshape. That let me change the geometry as I tested the mechanism."
          ],
          "photos": [
            [
              "2007-1.png",
              "Early CAD model in the retracted position."
            ],
            [
              "2007-2.png",
              "Final CAD assembly with the added linkage stages."
            ]
          ]
        },
        {
          "text": [
            "I used screws as pivots to check the linkage before machining custom shafts. A powered lead screw extended and retracted the mechanism, but travel was slow and the two sides moved unevenly. I compared torque–speed curves and chose a goBILDA torque servo for its estimated torque margin."
          ],
          "photos": [
            [
              "2007-5.jpg",
              "Checking linkage motion and joint retention."
            ],
            [
              "2007-6.jpeg",
              "Testing the lead screw and sliding guides."
            ]
          ]
        },
        {
          "title": "Stiffer links, adjustable joints",
          "text": [
            "The acrylic links deflected and cracked under sudden loads. I bent flanges into metal links to increase stiffness without doubling the material.",
            "Delrin shafts and through-bolts let me adjust the clamping force at each pivot. The tradeoff was time. Each joint needed individual attention, and small differences in shaft length made it harder to keep the two sides aligned."
          ],
          "photos": [
            [
              "2007-7.jpg",
              "Changing the link material, flanges, and pivot hardware."
            ]
          ]
        },
        {
          "title": "Finding the source of friction",
          "text": [
            "The hand-bent chassis flanges weren’t quite square. They rubbed against the lead screw, so I pulled them inward with a rubber band. Nylon washers and Delrin guides also helped the moving parts slide smoothly without a load."
          ],
          "photos": [
            [
              "2007-8.jpg",
              "Early chassis with the lead screw installed."
            ],
            [
              "2007-9.jpeg",
              "Clearance between the drive and the bent sheet metal."
            ],
            [
              "2007-10.jpeg",
              "Integrating the drive wheels and electronics."
            ],
            [
              "2007-11.png",
              "Linkage and guide assembly."
            ]
          ]
        },
        {
          "title": "What changed under load",
          "text": [
            "An early prototype pushed the trophy upward. Adding the remaining stages gave the lift more reach, but the collapsed mechanism was now too tall to fit beneath the trophy. I made hanging arms to reach the lower contact points. This moved the load off center and introduced a moment.",
            "I could feel the trophy binding when I pushed it by hand. I didn’t have time to isolate how much the offset, actuator torque, added mass, and joint friction each contributed. I returned to the shorter configuration before the competition."
          ],
          "photos": [
            [
              "2007-12.jpeg",
              "Testing an extended configuration on the bench."
            ],
            [
              "2007-13.jpeg",
              "Checking the contact points under the trophy."
            ]
          ]
        },
        {
          "title": "Competition outcome",
          "text": [
            "My robot scored points by pushing nuts into the target zones for the cleaning task. Another robot blocked the ramp, so I couldn’t complete a lap. My earlier prototype had pushed the trophy upward, but the final assembly couldn’t lift it under competition conditions."
          ]
        },
        {
          "title": "What I’d test next",
          "text": [
            "I’d check clearance, binding, and lift time with the actual trophy every time I changed the number of stages. I’d also compare centered and offset loading on the same mechanism to see how much the contact geometry affected performance."
          ]
        }
      ],
      "formats": {
        "cover": {
          "width": 62,
          "anchor": "center"
        }
      }
    },
    {
      "id": "mit-arcturus",
      "title": "MIT Arcturus Robotics",
      "label": "Marine robotics",
      "category": "Build Teams",
      "cover": [
        "mit-arcturus-1.png",
        "The MIT Arcturus autonomous boat during testing."
      ],
      "summary": "I led a sensor mast redesign so the boat’s sensors could move as one unit and stay aligned.",
      "heading": "Hardware for an autonomous boat",
      "role": "MIT Arcturus Robotics · Mechanical team",
      "intro": "At Arcturus, I worked on three parts of our autonomous boat that had to hold up to repeated testing, transport, and servicing.",
      "sections": [
        {
          "title": "A removable sensor mast",
          "text": [
            "I led the redesign of the mast that supports the boat’s perception sensors. I wanted the team to be able to transfer the assembly without disturbing how the sensors were aligned with one another.",
            "I designed a modular assembly that keeps the sensors together during transfer. The mounting structure also had to accommodate impact loads on the boat."
          ],
          "photos": [
            [
              "home-2.png",
              "The sensor assembly as a single module."
            ],
            [
              "mit-arcturus-0.png",
              "The mast and its mounting interface on the boat."
            ]
          ]
        },
        {
          "title": "Water delivery",
          "text": [
            "I led the water pump validation project. I modeled flow through the plumbing and the trajectory of the outgoing water jet to evaluate the system’s reach. I built calculators so the team could reuse the analysis for future designs."
          ],
          "photos": [
            [
              "mit-arcturus-2.jpeg",
              "Testing the water delivery system."
            ]
          ],
          "link": [
            "Read the water delivery write-up",
            "https://arcturus.mit.edu/blog/mechanical/water-delivery"
          ]
        },
        {
          "title": "Electronics enclosure",
          "text": [
            "I worked with the team on an enclosure update to stiffen the structure and give the electrical team more vertical clearance between pegboards for servicing."
          ],
          "link": [
            "Read the enclosure write-up",
            "https://arcturus.mit.edu/blog/mechanical/electronics-enclosure"
          ]
        }
      ]
    },
    {
      "id": "mit-motorsports",
      "title": "MIT Motorsports",
      "label": "Suspension",
      "category": "Build Teams",
      "cover": [
        "mit-motorsports-0.png",
        "Finished red camber clevises for MIT Motorsports."
      ],
      "summary": "A closer look at the stress analysis and machining of a race car’s adjustable camber clevis.",
      "heading": "Camber clevis",
      "role": "MIT Motorsports · Suspension",
      "intro": "Camber is the tilt of a wheel when you look at a car head-on. The clevis is a small part of the suspension that lets the team adjust that angle.",
      "sections": [
        {
          "title": "Stress analysis",
          "text": [
            "The finite element model shows how stress varies across the clevis, including the transitions around the mounting holes."
          ],
          "photos": [
            [
              "mit-motorsports-5.jpg",
              "Von Mises stress distribution in the clevis model."
            ]
          ]
        },
        {
          "title": "In the machine shop",
          "text": [
            "These photos follow the parts from the machining setup through finishing."
          ],
          "photos": [
            [
              "mit-motorsports-4.jpg",
              "Workholding and machining setup."
            ],
            [
              "mit-motorsports-3.jpg",
              "Parts and remaining stock on the bench."
            ],
            [
              "mit-motorsports-2.jpg",
              "Machined clevises before finishing."
            ],
            [
              "mit-motorsports-1.jpg",
              "Parts suspended on a wire during finishing."
            ]
          ]
        }
      ]
    },
    {
      "id": "2002",
      "title": "Architected Materials",
      "label": "MIT 2.002",
      "category": "Classes",
      "cover": [
        "2002-3.png",
        "Microscope image of our printed repeating structure."
      ],
      "summary": "Our team of four designed a repeating cell to resist compression while keeping its density low.",
      "heading": "Designing a lighter lattice",
      "role": "MIT 2.002 · Team of four",
      "intro": "The competition scored our material on density, toughness, and stiffness under compression. The loading face was chosen at random, so the structure had to work along all three axes.",
      "sections": [
        {
          "title": "Comparing unit cells",
          "text": [
            "Each of us proposed a different geometry. I started with a gyroid for its continuous curves. After comparing predicted scores, I favored a simpler plate structure and focused on elastic stiffness. We compared our models at a displacement of 5% of the cell length."
          ],
          "photos": [
            [
              "2002-0.png",
              "My gyroid simulation under compression."
            ],
            [
              "2002-1.png",
              "A competing plate geometry under the same imposed displacement."
            ]
          ]
        },
        {
          "title": "Making the cell printable",
          "text": [
            "Where the plates crossed, we added a hole so the repeated cells wouldn’t trap resin in closed volumes. We then rounded sharp corners around the opening to reduce stress concentrations.",
            "We varied wall thickness and hole diameter together, checking the predicted score, minimum printable features, and relative density. Our 10 mm cell used a 1.7 mm hole and 0.75 mm walls, both above the 0.5 mm minimum."
          ],
          "photos": [
            [
              "2002-2.png",
              "Finite element model of the intersecting plates."
            ]
          ]
        },
        {
          "title": "Compression test",
          "video": "Pc7aWtLTcas",
          "videoTitle": "Time-lapse of our printed material under compression"
        }
      ]
    },
    {
      "id": "pid-robot",
      "title": "Line-Following Robot",
      "label": "Robotics",
      "category": "Classes",
      "cover": [
        "home-4.png",
        "The wheeled robot following the black line on the course."
      ],
      "summary": "A small wheeled robot follows a marked path across a tabletop course. Watch the test run.",
      "heading": "Line-following robot",
      "role": "Individual project · Robotics",
      "intro": "I built a mobile robot to follow a black line across a light surface. The video shows the robot navigating the course.",
      "sections": [
        {
          "title": "On the course",
          "video": "KSdB322Fdk-",
          "videoTitle": "Line-following robot test run"
        }
      ]
    },
    {
      "id": "2002-lab-abstracts",
      "title": "Mechanics of Materials",
      "label": "MIT 2.002",
      "category": "Classes",
      "cover": [
        "home-5.png",
        "A page from my materials lab work, with simulation and test results."
      ],
      "summary": "Two lab studies on strain concentration and the mechanical behavior of aluminum and steel.",
      "heading": "Testing mechanics of materials",
      "role": "MIT 2.002 · Laboratory studies",
      "intro": "These two experiments explore how a part’s geometry affects local strain and how the material itself responds to loading.",
      "sections": [
        {
          "title": "Strain concentration",
          "text": [
            "I investigated strain concentration using strain gauges, digital image correlation, finite element modeling, and photoelasticity."
          ],
          "link": [
            "Read the strain concentration study",
            "https://drive.google.com/file/d/19ancD8Jg2ieUg1zad9XTvKSTWwsKW91_/view?usp=share_link"
          ]
        },
        {
          "title": "Aluminum and steel",
          "text": [
            "The second study examined the mechanical characteristics of ductile metal specimens, comparing aluminum and steel."
          ],
          "link": [
            "Read the metal testing study",
            "https://drive.google.com/file/d/16BiT4ruu032lRxy1ik3l4WZnDNSsTTKc/view?usp=share_link"
          ]
        }
      ]
    }
  ],
  "about": {
    "name": "Andrew Chen",
    "heading": "Hi, I’m Andrew.",
    "tag": "",
    "bio": "I'm a 3rd year undergraduate student studying mechanical engineering at MIT. \n\nI enjoy working with teams to bring positive impact on people by developing real solutions to complex problems. So far, that's led me to work on projects in robotic manipulation, manufacturing, autonomous boats, motorsports, and sustainability.",
    "email": "Andrew8@mit.edu",
    "linkedin": "https://www.linkedin.com/in/andrewch3n/",
    "portrait": [
      "photo-4c734a108a7ad6c6bb3a323d.jpg",
      "Andrew Chen"
    ],
    "layout": [
      [
        "heading"
      ],
      [
        "tag"
      ],
      [
        "bio"
      ],
      [
        "portrait"
      ],
      [
        "actions"
      ]
    ],
    "extra": [],
    "formats": {
      "bio": {
        "font": "Georgia",
        "size": 21,
        "color": "#1C6693",
        "align": "left",
        "width": 100,
        "anchor": "right",
        "height": 169
      },
      "tag": {
        "width": 94,
        "anchor": "left",
        "height": 21
      }
    },
    "portraitPlacement": "left"
  },
  "style": {
    "color": "#2059e7",
    "columns": 3,
    "radius": 12,
    "align": "left"
  }
};
