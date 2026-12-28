window.portfolio = {
  "masthead": {
    "heading": "I enjoy solving design problems with an understanding of how each decision affects overall system performance.",
    "intro": "I’m Andrew, a mechanical engineering student at MIT. I’m passionate about robotics because of its potential to solve a wide range of real-world problems and the engineering challenge of making those solutions reliable under uncertainty."
  },
  "collections": [
    {
      "id": "robotics",
      "title": "Robotics",
      "projects": [
        "pid-robot",
        "mit-arcturus",
        "2007"
      ]
    },
    {
      "id": "mechanical-design",
      "title": "Mechanical Design",
      "projects": [
        "2002",
        "mit-arcturus",
        "mit-motorsports",
        "2007"
      ]
    },
    {
      "id": "analysis-testing",
      "title": "Analysis & Testing",
      "projects": [
        "2002-lab-abstracts",
        "pid-robot",
        "2002",
        "mit-arcturus",
        "mit-motorsports"
      ]
    },
    {
      "id": "class-projects",
      "title": "Classes",
      "projects": [
        "2002-lab-abstracts",
        "2007",
        "2002",
        "pid-robot"
      ],
      "hidden": true
    }
  ],
  "projects": [
    {
      "id": "2007",
      "title": "Designing a Mobile Scissor Lift for Carrying Weights",
      "label": "Mechanism Design · CAD · Machining",
      "cover": [
        "2007-0.jpg",
        "My robot at the 2.007 competition with the shortened scissor lift and radio controller.",
        2048,
        1536
      ],
      "summary": "I designed a folding scissor lift to fit inside a 12 × 12 × 16-inch starting box.",
      "heading": "Designing a Mobile Scissor Lift for Carrying Weights",
      "role": "2.007 Competition Robot",
      "intro": "",
      "sections": [
        {
          "photos": [
            [
              "2007-1.png",
              "Prototype CAD with the lift retracted.",
              992,
              508
            ],
            [
              "2007-2.png",
              "Final CAD with the additional linkage stages.",
              966,
              978
            ]
          ]
        },
        {
          "title": "Overview",
          "text": [
            "For MIT's 2.007 Design and Manufacturing course, I designed and fabricated a robot from scratch to complete tasks on a competition gameboard. The individual project took me through mechanical design, prototyping, machining, and testing, culminating in a head-to-head robotics competition at the class finale."
          ]
        },
        {
          "title": "Competition Strategy",
          "text": [
            "I compared scoring strategies by estimating task times and potential points within the 90-second manual-control period. My initial plan called for two dual-purpose robots. One would lift the trophy and complete the champagne tilt. The other would pull the spare tire and spin the tire to 25 rad/s.",
            "As fabrication progressed, I narrowed the scope to one robot so I’d have time to build and test it."
          ],
          "photos": [
            [
              "2007-3.png",
              "My initial scoring strategy. The times and points are estimates.",
              1774,
              887
            ]
          ],
          "link": [
            "Compare the scoring strategies",
            "https://docs.google.com/spreadsheets/d/1eqxZ1Fl86MR7OaFA-UdOHuVaZH39leED7bCI7fJ4qVM/edit?gid=1315537835#gid=1315537835"
          ]
        },
        {
          "title": "Design Conceptualization Stage",
          "short": "Design requirements",
          "text": [
            "I began by translating the trophy-lifting task into functional requirements, competition constraints, and design objectives. These guided my comparison of lifting mechanisms and the development of the initial prototype."
          ]
        },
        {
          "subtitle": "Functional Requirements",
          "facts": [
            [
              "Vertical Reach",
              "Raise the trophy to its required scoring position."
            ],
            [
              "Lifting Capacity",
              "Provide sufficient force throughout the lifting motion, accounting for the task load, the mechanism’s own weight, friction, and changes in mechanical advantage."
            ],
            [
              "Stability",
              "Maintain the robot’s balance and the lifting platform’s alignment throughout operation, including when fully extended under load."
            ],
            [
              "Structural Integrity",
              "Withstand expected operating loads without buckling, fracture, or unintended joint loosening."
            ]
          ]
        },
        {
          "subtitle": "Competition Constraints",
          "facts": [
            [
              "Starting Dimensions",
              "The complete robot, including the retracted lifting mechanism, must fit within a 12 × 12 × 16-inch starting envelope."
            ],
            [
              "Actuator Budget",
              "The robot must operate within the permitted budget of four gearhead motors and four servos, shared between the lift and other robot functions."
            ],
            [
              "Round Duration",
              "The competition allots 90 seconds to manual control of the robot. Getting into position and lifting must fit within this period alongside other scoring tasks."
            ]
          ]
        },
        {
          "subtitle": "Design Objectives",
          "facts": [
            [
              "Simple Actuation",
              "Favor a single actuator and a straightforward transmission to reduce mechanical complexity."
            ],
            [
              "Low Moving Mass",
              "Keep moving parts light to reduce torque requirements while maintaining strength and stiffness."
            ],
            [
              "Rapid Fabrication",
              "My class schedule often overlapped with shop hours. I favored parts I could waterjet, laser-cut, or 3D-print so I could iterate with less time in the shop."
            ]
          ]
        },
        {
          "title": "Concept Exploration and Down-Selection",
          "short": "Concept selection",
          "text": [
            "I sketched the motion of five lifting mechanisms and considered how each would generate lifting force, retract into the starting envelope, and integrate with the available actuators."
          ],
          "facts": [
            [
              "Cam and Follower",
              "Offered potential for high-force, short-stroke motion, but achieving the required vertical reach created packaging challenges."
            ],
            [
              "Pulley-Driven Elevator",
              "Offered straightforward lifting actuation, but reaching the target height required a supporting structure. A telescoping version introduced additional components, alignment requirements, and potential failure points."
            ],
            [
              "Rack and Pinion",
              "Provided direct linear motion, but reaching the target height called for extra stages and a more complex drive."
            ],
            [
              "Four-Bar Linkage",
              "Offered several actuation options, but the large swept space and changing load moment made the proposed configuration less suitable for the constrained robot."
            ],
            [
              "Scissor Lift",
              "Combined compact retraction with substantial vertical extension, although stability and high initial actuation force required further attention."
            ]
          ]
        },
        {
          "text": [
            "I compared the concepts using a weighted decision matrix based on lifting-force capability, stability, actuation simplicity, compactness, vertical reach, and manufacturability."
          ],
          "photos": [
            [
              "2007-4.jpg",
              "Weighted decision matrix comparing the five lifting mechanisms.",
              1534,
              566
            ]
          ]
        },
        {
          "text": [
            "The scissor lift ranked highest overall because it combined vertical reach with compact retraction. I still had to address stability, the force needed to start lifting at a shallow angle, and the time required to make and assemble the parts."
          ]
        },
        {
          "title": "Physical Prototyping Stage",
          "short": "Prototyping"
        },
        {
          "subtitle": "Linkage Prototyping",
          "text": [
            "I developed an initial Onshape model and physical linkage prototype to explore how the lift moved and how I could assemble it. I kept the link dimensions preliminary while I worked out the actuation, then adjusted the geometry for reach and packaging."
          ],
          "photos": [
            [
              "2007-5.jpg",
              "Early linkage prototype and pivot retention options.",
              703,
              545
            ]
          ],
          "alongside": true
        },
        {
          "subtitle": "Actuation and Parametric Design",
          "text": [
            "I developed a lead-screw-driven scissor lift and demonstrated extension and retraction with a powered prototype. For the initial assembly, I used screws as pivot joints to test the motion before machining custom shafts. The mechanism worked, but its slow travel and uneven motion between the two sides exposed limitations in the drive and joint design.",
            "I compared motor torque–speed curves and selected a goBILDA torque servo for its estimated torque margin. I also linked the rail lengths, fastener spacing, and platform dimensions to the scissor-link length in Onshape, allowing related geometry to update together as I revised the lift."
          ],
          "photos": [
            [
              "2007-6.jpeg",
              "The goBILDA servo coupled to the lead screw on the acrylic prototype.",
              1100,
              1600
            ]
          ],
          "alongside": true
        },
        {
          "subtitle": "Link and Joint Development",
          "text": [
            "My acrylic links deflected and fractured under load. I considered layering flat links, then bent flanges into metal links to increase stiffness without doubling the material."
          ],
          "photos": [
            [
              "2007-7.jpg",
              "The fractured acrylic prototype, flat metal link, and flanged metal link.",
              827,
              688
            ]
          ],
          "alongside": true
        },
        {
          "text": [
            "I used Delrin shafts with through-bolts and nuts so I could tune the preload and alignment of each linkage pair with a screwdriver. That adjustment let me compensate for small differences in shaft length without repeatedly machining shafts or retaining-ring grooves.",
            "The tradeoff was assembly time. A power drill sped up fastening and removal, but every pivot still needed individual adjustment."
          ],
          "photos": [
            [
              "2007-8.jpg",
              "Lead screw, Delrin guides, and pivot hardware inside the chassis.",
              1920,
              1440
            ]
          ],
          "alongside": true
        },
        {
          "subtitle": "Chassis Assembly and Friction",
          "text": [
            "Building the chassis exposed differences between the CAD model and the physical assembly. The hand-bent sheet-metal flanges were not consistently square, creating rubbing against the lead screw. I pulled the flanges inward and retained the adjustment with a rubber band, which reduced the rubbing during operation.",
            "I also incorporated nylon washers and Delrin sliding guides to manage contact between moving parts and the sheet-metal frame. By the later assembly stage, the lift moved smoothly without a load."
          ],
          "photos": [
            [
              "2007-9.jpeg",
              "An earlier chassis prototype and the clearance around the drive.",
              768,
              1024
            ],
            [
              "2007-10.jpeg",
              "The later chassis with drive wheels and electronics for remote control.",
              1024,
              768
            ]
          ]
        },
        {
          "title": "Trophy Interface and Design Revision",
          "short": "Trophy interface",
          "text": [
            "An earlier milestone prototype, assembled with fewer linkage stages, successfully pushed the trophy upward. After I added the remaining stages to reach the intended height, the mechanism could no longer perform that lift.",
            "The retracted lift was now too tall to fit beneath the trophy. I fabricated hanging arms to reach the lower contact points, which moved the load off center and introduced a moment. I could feel the trophy binding when I pushed it by hand.",
            "I suspected a combination of insufficient actuator output, increased moment loading, joint friction, and added moving mass. I did not have enough time to isolate their individual contributions before competition."
          ],
          "photos": [
            [
              "2007-11.png",
              "The hanging arms reached below the platform and offset the load.",
              1411,
              1536
            ]
          ],
          "alongside": true
        },
        {
          "subtitle": "Returning to a Tested Configuration",
          "text": [
            "I removed linkage stages and returned to the shorter configuration that had worked at an earlier milestone. I also removed the additional assist bands to retain the previously tested arrangement. This reduced the lift’s maximum reach, but the slow lead-screw travel already limited the scoring value of pursuing the full-height lift.",
            "With competition approaching, I prioritized the earlier working configuration over further changes that I could not adequately test."
          ],
          "photos": [
            [
              "2007-12.jpeg",
              "Checking the extended configuration on the bench.",
              1024,
              768
            ],
            [
              "2007-13.jpeg",
              "Weighing the robot with the shorter lift installed.",
              768,
              1024
            ]
          ]
        },
        {
          "title": "Competition Outcome",
          "short": "Competition outcome",
          "text": [
            "My robot scored points by pushing nuts into the target zones for the cleaning task. It could drive laps, but another robot blocked its path up the ramp during my match. My earlier prototype had pushed the trophy upward, but the final assembly couldn’t lift it under competition conditions."
          ]
        },
        {
          "title": "Learnings",
          "text": [
            "This project taught me that adding reach to a working mechanism requires renewed testing of the complete system. The additional linkage stages changed the packaging and loading conditions, and the earlier prototype’s success did not carry over to the expanded assembly.",
            "In another iteration, I would test the trophy interface under representative loading after each change in linkage count, checking clearance, binding, and lift time before continuing. I’d compare centered and offset loading on the same mechanism to isolate the effect of the contact geometry.",
            "I would also simplify the joints, control the dimensions that govern alignment more carefully, and compare alternative lifting mechanisms earlier. Those changes would leave more time to revise the design around its actual behavior."
          ]
        }
      ],
      "formats": {
        "cover": {
          "width": 63,
          "anchor": "center"
        }
      },
      "year": 2026,
      "thumbnail": "covers/2007.jpg"
    },
    {
      "id": "mit-motorsports",
      "title": "MIT Motorsports",
      "label": "Stress Analysis · FEA · Machining",
      "cover": [
        "mit-motorsports-0.png",
        "Finished red camber clevises for MIT Motorsports.",
        1920,
        1280
      ],
      "summary": "A closer look at the stress analysis and machining of a race car’s adjustable camber clevis.",
      "heading": "Camber Clevis",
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
              "Von Mises stress distribution in the clevis model.",
              1372,
              1158
            ]
          ]
        },
        {
          "title": "In the machine shop",
          "text": [
            "The shop photos show the machining setup, stock, and assembled clevises."
          ],
          "photos": [
            [
              "mit-motorsports-4.jpg",
              "Workholding and machining setup.",
              1920,
              2560
            ],
            [
              "mit-motorsports-3.jpg",
              "Parts and remaining stock on the bench.",
              1920,
              2560
            ],
            [
              "mit-motorsports-2.jpg",
              "Machined clevises with fasteners installed.",
              1920,
              2560
            ],
            [
              "mit-motorsports-1.jpg",
              "Linked metal hooks hanging from the support bar.",
              1920,
              2560
            ]
          ]
        }
      ],
      "year": 2026,
      "thumbnail": "covers/mit-motorsports.png"
    },
    {
      "id": "mit-arcturus",
      "title": "MIT Arcturus Robotics",
      "label": "Sensor Integration · Fluid Modeling",
      "cover": [
        "mit-arcturus-1.png",
        "The MIT Arcturus autonomous boat during testing.",
        746,
        532
      ],
      "summary": "I led a sensor mast redesign so the boat’s sensors could move as one unit and stay aligned.",
      "heading": "MIT Arcturus Robotics",
      "role": "Marine robotics · Mechanical team",
      "intro": "At Arcturus, I worked on three parts of our autonomous boat that had to hold up to repeated testing, transport, and servicing.",
      "sections": [
        {
          "title": "Sensor Mast Redesign",
          "text": [
            "I led the redesign of the mast that carries the boat’s perception sensors. The fixture had to withstand impacts and keep the sensors aligned with the boat’s coordinate frame.",
            "I designed a removable assembly so we could transfer the sensors as a unit for testing while preserving their positions relative to one another."
          ],
          "photos": [
            [
              "home-2.png",
              "The sensor assembly as a single module.",
              776,
              607
            ],
            [
              "mit-arcturus-0.png",
              "The mast and its mounting interface on the boat.",
              956,
              948
            ]
          ],
          "byline": "Project lead",
          "link": [
            "Read the team’s sensor mast write-up",
            "https://arcturus.mit.edu/blog/mechanical/three-cam-sensormast"
          ]
        },
        {
          "title": "Water Pump Validation",
          "text": [
            "I modeled pipe flow through the boat’s plumbing and the trajectory of the outgoing water jet to evaluate the system’s reach. I built calculators so the team could reuse the pipe-flow and projectile-motion analysis in future designs.",
            "Our team tested the existing pump against a 5 m range requirement. The stream reached about 7 m, so we kept the pump and revisited the drag assumptions in our model."
          ],
          "photos": [
            [
              "mit-arcturus-2.jpeg",
              "Testing the water delivery system.",
              3840,
              2880
            ]
          ],
          "link": [
            "Read the water delivery write-up",
            "https://arcturus.mit.edu/blog/mechanical/water-delivery"
          ],
          "byline": "Project lead"
        },
        {
          "title": "Electronics Enclosure Update",
          "text": [
            "I worked with the team to stiffen the electronics enclosure and increase vertical clearance between pegboards, making it easier for the electrical team to service the boat."
          ],
          "link": [
            "Read the enclosure write-up",
            "https://arcturus.mit.edu/blog/mechanical/electronics-enclosure"
          ],
          "byline": "Collaborator"
        }
      ],
      "year": 2026,
      "thumbnail": "covers/mit-arcturus.png"
    },
    {
      "id": "2002",
      "title": "Architected Materials Design Competition",
      "label": "Lattice Design · Compression Testing",
      "cover": [
        "2002-3.png",
        "Microscope image of our printed repeating structure.",
        1280,
        1040
      ],
      "summary": "Our team of four designed a repeating cell to resist compression while keeping its density low.",
      "heading": "Architected Materials Design Competition",
      "role": "MIT 2.002 · Team of four",
      "intro": "The competition scored our material on density, toughness, and stiffness under compression. The loading face was chosen at random, so the structure had to work along all three axes.",
      "sections": [
        {
          "title": "Comparing Unit Cells",
          "text": [
            "Each of us proposed a different geometry. I started with a gyroid because its continuous curves avoided sharp internal corners and I wanted a similar response along each loading direction.",
            "We compared the unit cells in SolidWorks using finite element analysis (FEA), imposing a displacement of 5% of the cell length. After calculating predicted scores, I favored a simpler plate design. I focused on elastic stiffness because estimating toughness would have required more extensive modeling."
          ],
          "photos": [
            [
              "2002-0.png",
              "My gyroid simulation under compression.",
              1672,
              1198
            ],
            [
              "2002-1.png",
              "A competing plate geometry under the same imposed displacement.",
              502,
              380
            ]
          ]
        },
        {
          "title": "Making the Cell Printable",
          "text": [
            "My teammates and I ran simulations and calculated scores in parallel. We added a hole at the intersection of the plates so the repeating cells wouldn’t trap resin in closed volumes. The opening created a stress concentration, so we filleted the sharp corners around it."
          ],
          "photos": [
            [
              "2002-2.png",
              "Finite element model of the intersecting plates.",
              1160,
              714
            ]
          ]
        },
        {
          "title": "Optimizing the Geometry",
          "text": [
            "We held wall thickness constant and reduced the hole diameter to improve the predicted score. Then we tried a thinner wall and repeated the sweep. We stopped when a smaller hole would be difficult to print or a thinner wall would bring relative density below 20%."
          ]
        },
        {
          "title": "Verifying Design Requirements",
          "facts": [
            [
              "Unit cell",
              "The cell fits inside a 10 × 10 × 10 mm cube. Matching faces allow it to repeat along all three axes."
            ],
            [
              "Relative density",
              "The competition required a relative density between 20% and 25%."
            ],
            [
              "Minimum feature",
              "The hole diameter was 1.7 mm and the wall thickness was 0.75 mm. Both exceeded the 0.5 mm minimum, set at 5% of the cell length."
            ],
            [
              "Geometry",
              "The plates formed one connected solid. A plate across the middle of each face prevented a simple 2.5D extrusion, and the holes kept the repeated cells open."
            ]
          ]
        },
        {
          "title": "Compression Test",
          "video": "2002.mp4",
          "videoTitle": "Time-lapse of our printed material under compression",
          "poster": "2002-poster.jpg",
          "width": 772,
          "height": 576
        }
      ],
      "year": 2026,
      "thumbnail": "covers/2002.png"
    },
    {
      "id": "pid-robot",
      "title": "Line-Following Robot",
      "label": "Feedback Control · Robot Testing",
      "cover": [
        "home-4.png",
        "The wheeled robot following the black line on the course.",
        652,
        510
      ],
      "summary": "A small wheeled robot follows a marked path across a tabletop course. Watch the test run.",
      "heading": "Line-Following Robot",
      "role": "Individual project · Feedback control",
      "intro": "I built a mobile robot to follow a black line across a light surface. The video shows the robot navigating the course.",
      "sections": [
        {
          "title": "On the Course",
          "video": "pid-robot.mp4",
          "videoTitle": "Line-following robot test run",
          "poster": "pid-robot-poster.jpg",
          "width": 576,
          "height": 1024
        }
      ],
      "year": 2025,
      "thumbnail": "covers/pid-robot.png"
    },
    {
      "id": "2002-lab-abstracts",
      "title": "Testing Mechanics of Materials",
      "label": "Strain Measurement · FEA · Materials Testing",
      "cover": [
        "home-5.png",
        "A page from my materials lab work, with simulation and test results.",
        1142,
        893
      ],
      "summary": "Two lab studies on strain concentration and the mechanical behavior of aluminum and steel.",
      "heading": "Testing Mechanics of Materials",
      "role": "MIT 2.002 · Laboratory studies",
      "intro": "These two experiments explore how a part’s geometry affects local strain and how the material itself responds to loading.",
      "sections": [
        {
          "title": "Strain Concentration",
          "text": [
            "I investigated how geometry concentrates strain using strain gauges, digital image correlation (DIC), finite element modeling (FEM), and photoelasticity."
          ],
          "link": [
            "Read the strain concentration study",
            "https://drive.google.com/file/d/19ancD8Jg2ieUg1zad9XTvKSTWwsKW91_/view?usp=share_link"
          ]
        },
        {
          "title": "Aluminum and Steel",
          "text": [
            "The second study examined the mechanical characteristics of ductile metal specimens, comparing aluminum and steel."
          ],
          "link": [
            "Read the metal testing study",
            "https://drive.google.com/file/d/16BiT4ruu032lRxy1ik3l4WZnDNSsTTKc/view?usp=share_link"
          ]
        }
      ],
      "year": 2026,
      "thumbnail": "covers/2002-lab-abstracts.png"
    }
  ],
  "upcoming": {
    "id": "mass-manufacturing-50-yoyos",
    "title": "Mass-Manufacturing 50 yoyos",
    "role": "MIT 2.008 · Design and Manufacturing II",
    "year": 2026
  },
  "about": {
    "name": "Andrew Chen",
    "heading": "Hi, I’m Andrew!",
    "tag": "",
    "bio": "I’m in my 3rd year of studying mechanical engineering at MIT. I enjoy solving problems that improve quality of living and figuring out how to ensure these solutions hold up. These can be anything from experimenting with lifestyle habits to working out the details of a technical project to meet design specifications. So far, that's led me through individual and team projects exploring the challenges of robotic manipulation, manufacturing, autonomous boats, and motorsports.\n\nThis past summer, I worked with my NASA LunaRecycle competition team to successfully deliver and demonstrate the physical prototype of our proposed lunar recycling and manufacturing solution. I designed the hardware and processes to enable a commercial desktop injection molder to take in recycled plastic as feedstock and output filament that we were able to print parts with on a 3D printer.",
    "email": "Andrew8@mit.edu",
    "linkedin": "https://www.linkedin.com/in/andrewchen-meche/",
    "portrait": [
      "photo-4c734a108a7ad6c6bb3a323d.jpg",
      "Andrew Chen"
    ],
    "portraitPlacement": "left"
  },
  "style": {
    "color": "#2059e7",
    "columns": 3,
    "radius": 12,
    "align": "left"
  }
};
