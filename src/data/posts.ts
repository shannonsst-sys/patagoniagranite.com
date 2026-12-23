export type Post = {
  slabLink?: { href: string; label: string };
  slug: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  image: string;
  intro: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
    image?: { src: string; alt: string; caption: string };
    table?: { headers: string[]; rows: string[][] };
  }[];
  comparison?: { title: string; headers: string[]; rows: string[][] };
  faqs: { q: string; a: string }[];
};

export const posts: Post[] = [
{
  "slug": "patagonia-granite-dining-table-crop-approval",
  "title": "Patagonia Granite Dining Tables: Approving the PAT-02 Crop",
  "description": "Compare tabletop crops on PAT-02 and give your fabricator a clear record of which mineral features to retain before requesting a dining table estimate.",
  "date": "2026-12-18",
  "readTime": "2 min",
  "image": "/assets/images/products/patagonia-granite/patagonia-granite-slab-02-full.webp",
  "slabLink": {
    "href": "/slabs/patagonia-granite-slab-02/",
    "label": "Inspect the numbered PAT-02 slab and request current photos"
  },
  "intro": "A tabletop preview helps you decide where the strongest marking should sit. To carry that decision into a quote, the fabricator needs to know exactly which part of the numbered slab you selected.",
  "sections": [
    {
      "heading": "Compare the view from the end seat",
      "paragraphs": [
        "Place two outlines of the same size on the full-slab image. Let one frame the boldest mineral patch in the middle and shift the other toward an end. Compare them with the dining chairs and a centerpiece in mind. For an oval top, trace the actual curve so you can see which markings disappear at the corners."
      ]
    },
    {
      "heading": "Translate the preferred view into a cutting reference",
      "paragraphs": [
        "Save the preferred preview and pair it with a straight-on slab photograph. Label the slab ID, finished length and width, outline revision and which end faces the room entrance. Circle one feature to preserve. Ask the fabricator to return an annotated crop showing usable boundaries before authorizing cutting."
      ]
    },
    {
      "heading": "Request an estimate for the same scope",
      "paragraphs": [
        "Open the PAT-02 slab page and request current photographs and an estimate. Paste a shareable link to the marked image in the detailed inquiry form, or send the image with the slab number PAT-02 via WhatsApp. Specify the edge finish and say whether you need a stone top only or a base as well. Give the destination and ask for packing and delivery as separate lines."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Can the 3D view serve as my final cutting template?",
      "a": "Use it to record the visual preference. Confirm final dimensions, slab identity and the fabricator’s marked drawing before releasing the top for cutting."
    }
  ]
},
{
  "slug": "patagonia-granite-desktop-cable-grommet",
  "title": "Patagonia Granite Desktops: How to Specify a Cable Grommet",
  "description": "Choose a cable opening for a Patagonia granite desktop, mark its position on the slab photo and request an itemized fabrication quote.",
  "date": "2026-12-17",
  "readTime": "2 min",
  "image": "/assets/images/products/patagonia-granite/patagonia-granite-slab-01-full.webp",
  "slabLink": {
    "href": "/slabs/patagonia-granite-slab-01/",
    "label": "View the PAT-01 full slab before choosing a desktop crop"
  },
  "intro": "A brass cable ring can look perfectly placed on a desk elevation and still open directly above a drawer runner. Before approving a stone desktop, reconcile the hardware drawing, the cabinet plan and the actual slab photograph.",
  "sections": [
    {
      "heading": "Use the cutout dimension from the hardware drawing",
      "paragraphs": [
        "The outside diameter of a trim ring describes what you see after installation. The hole underneath can be smaller. Send the exact hardware model and its template to the fabricator. For a powered insert, also show the housing below the top and the route for the cable. Have the installer check the clearance with the drawer fully open."
      ]
    },
    {
      "heading": "Compare two positions on the same slab",
      "paragraphs": [
        "Outline the desktop on a numbered full-slab photograph. Mark the seated side, the monitor footprint and the proposed opening at scale. If the ring would interrupt a crystal patch you chose the slab for, ask for an alternative overlay with the opening shifted along the back edge. Have the fabricator review each position against the actual stone, supports and edge distances before selecting one."
      ]
    },
    {
      "heading": "What to send with a desktop quote request",
      "paragraphs": [
        "Use the inquiry link on the PAT-01 slab page. Include the finished length and depth, exposed edges, hardware drawing, cabinet section and delivery destination. Ask for the slab crop and separate amounts for the opening, edge finishing and packing. Mark the drawing revision so the installer and fabricator approve the same hole position."
      ]
    }
  ],
  "faqs": [
    {
      "q": "What if I have not chosen the grommet yet?",
      "a": "Request a provisional desktop quote and identify the opening as pending hardware selection. Supply the final template before authorizing cutting."
    }
  ]
},
{
  "slug": "patagonia-granite-display-plinth",
  "title": "How to Specify a Patagonia Granite Display Plinth",
  "description": "Plan the four visible faces and top of a Patagonia Granite display plinth, compare vein placement and request a quote for the intended construction.",
  "date": "2026-12-16",
  "readTime": "2 min",
  "image": "/assets/images/products/patagonia-granite/patagonia-granite-slab-01-full.webp",
  "slabLink": {
    "href": "/slabs/patagonia-granite-slab-01/",
    "label": "Inspect the PAT-01 slab and its mineral pattern"
  },
  "intro": "A display plinth seen from a shop doorway has a clear front. In the middle of a showroom, shoppers can walk around it. That changes how many faces need a coordinated pattern and which corner deserves the best match.",
  "sections": [
    {
      "heading": "Unfold the plinth onto paper",
      "paragraphs": [
        "Draw the four side faces in order and label the top separately. Put an arrow on each panel pointing toward the top. Mark the main viewing corner and the footprint of the object on the lid. Fold a paper copy around a box to see which faces meet and how much of the top stays visible."
      ]
    },
    {
      "heading": "Spend the strongest crystal on a visible face",
      "paragraphs": [
        "Ask for the five outlines on a photograph of the numbered slab. Try placing one crystal across the main corner. Then compare a layout that keeps the entire crystal on the front face. Ask for a view of the opposite corner too. A continuous band across the front and side can end abruptly where the last panel meets the first."
      ]
    },
    {
      "heading": "Clarify what the quoted plinth includes",
      "paragraphs": [
        "Send finished dimensions, the panel drawing, edge detail and the display object’s weight and footprint through the inquiry page. Ask the workshop to confirm the proposed support with the display designer. Request separate prices for stone panels, corner work, any internal frame, assembly and packing. Specify whether you expect one assembled unit or labeled panels for local assembly."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Should a plinth against a wall have a finished back?",
      "a": "Mark the rear face on the drawing and state whether it will ever be visible if the display moves. Ask the supplier to show the cost of finishing that face separately."
    }
  ]
},
{
  "slug": "patagonia-granite-console-top",
  "title": "How to Select a Patagonia Granite Console Table Top",
  "description": "Choose a narrow console top from a numbered Patagonia Granite slab and specify the exposed edges, base fit and pattern crop for an accurate quote.",
  "date": "2026-12-15",
  "readTime": "2 min",
  "image": "/assets/images/products/patagonia-granite/patagonia-granite-slab-01-full.webp",
  "slabLink": {
    "href": "/slabs/patagonia-granite-slab-01/",
    "label": "See the PAT-01 full slab and detail photograph"
  },
  "intro": "A console table in a hallway is often seen first from one end. On a long, shallow top, the strongest crystal can occupy most of that end and leave little pattern visible farther down the hall. Decide where the eye should land before choosing the strip.",
  "sections": [
    {
      "heading": "Trace the visible strip",
      "paragraphs": [
        "Draw the finished top and mark the end facing the doorway. If the base has a raised metal lip, draw the opening inside that lip as well. On a scaled photograph of the proposed slab, compare a strip running along a dark band with one crossing it. Look at each crop from the doorway end with the lamp or tray you plan to use marked in place."
      ]
    },
    {
      "heading": "Check the fit at the back and ends",
      "paragraphs": [
        "Ask the furniture maker whether the top drops into a frame or sits on it. For a recessed top, request the actual opening and corner shape after the frame is finished. For a projecting top, mark which edges and underside strips can be seen. Confirm with the fabricator who will approve the fit before cutting."
      ]
    },
    {
      "heading": "Ask for the piece you intend to receive",
      "paragraphs": [
        "Send the base drawing, finished dimensions, desired thickness, corner detail and numbered slab crop through the inquiry page. Request separate figures for the top, exposed-edge finishing and packing. State whether the base is supplied locally so the quote covers the correct scope."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Can the two short ends have different finishes?",
      "a": "Specify each end on the plan. A wall-facing end and an end visible from the doorway may need different finishing work."
    }
  ]
},
{
  "slug": "patagonia-granite-bookmatched-backsplash-outlets",
  "title": "Planning Outlet Cutouts in a Patagonia Granite Backsplash",
  "description": "Map outlet covers and cutouts on the actual Patagonia Granite slab before approving a backsplash layout and requesting fabrication pricing.",
  "date": "2026-12-14",
  "readTime": "2 min",
  "image": "/assets/images/products/patagonia-granite/patagonia-granite-slab-01-full.webp",
  "slabLink": {
    "href": "/slabs/patagonia-granite-slab-01/",
    "label": "View the numbered PAT-01 slab and mineral detail"
  },
  "intro": "A small outlet opening can remove the center of a crystal. The cover plate hides a larger area still. Before approving the backsplash, ask to see both outlines on the proposed stone.",
  "sections": [
    {
      "heading": "Draw the view from the room",
      "paragraphs": [
        "Give the workshop a wall elevation with the finished counter line, upper cabinet edges and verified outlet positions. Label the left end as viewed from the kitchen. Use separate outlines for the opening and the cover plate. Include switches grouped under a single plate."
      ]
    },
    {
      "heading": "Compare two positions on the same slab",
      "paragraphs": [
        "Keep the wall openings fixed and slide the panel outline across the numbered slab photo. In one placement a dark band may vanish behind a plate. In another it may frame the cover or stretch across the uninterrupted wall. Review the cuts with the covers drawn in and ask your fabricator to check the proposed openings before approving the layout."
      ]
    },
    {
      "heading": "Request a cutout schedule with the price",
      "paragraphs": [
        "Send the slab reference, wall elevation, outlet schedule and delivery postcode through the inquiry page. Ask which openings are included, which will be finished on site and who verifies the final dimensions. Request separate prices for material, cutouts and exposed edges."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Which size should I use for the opening?",
      "a": "Have the project team supply the verified opening dimensions and plate dimensions separately. A photograph of the cover alone cannot define the fabrication cut."
    }
  ]
},
{
  "slug": "patagonia-granite-sample-approval",
  "title": "What Can a Patagonia Granite Sample Tell You Before You Order?",
  "description": "Specify a Patagonia Granite sample that answers your buying question, trace it to a slab photograph and record what the sample approval covers.",
  "date": "2026-12-13",
  "readTime": "2 min",
  "image": "/assets/images/products/patagonia-granite/patagonia-granite-slab-01-detail.webp",
  "slabLink": {
    "href": "/slabs/patagonia-granite-slab-01/",
    "label": "Compare the PAT-01 close-up with the complete slab"
  },
  "intro": "A small sample might land entirely inside a pale crystal or entirely within a darker patch. Both could come from the same slab. Decide what you need to approve before paying for a sample shipment.",
  "sections": [
    {
      "heading": "Match the sample to the decision",
      "paragraphs": [
        "For a finish decision, request a sample with the specified surface treatment and view it beside the cabinet or metal finish it will meet. For a color transition, request a piece that crosses the boundary between two mineral areas. Tell the supplier which boundary matters and ask what size can show it."
      ]
    },
    {
      "heading": "Trace the sample back to its source",
      "paragraphs": [
        "Ask whether the sample comes from the offered slab, a related slab or a general showroom set. Request a photograph of the sample next to its label and a full-face image of the offered slab. If it came from an offcut, ask the supplier to mark its former position where known. Compare the relative amounts of pale crystal and dark matrix in the sample and in your proposed cut."
      ],
      "image": {
        "src": "/assets/images/products/patagonia-granite/patagonia-granite-slab-01-full.webp",
        "alt": "Full PAT-01 slab showing several distinct light and dark mineral areas",
        "caption": "Use the full face to review how much of each mineral area your finished piece would include."
      }
    },
    {
      "heading": "Put the approval in writing",
      "paragraphs": [
        "Record the sample ID, date, finish and the decision it supports. Approve the layout separately on the numbered slab drawing. To request a sample quote, send the finish, feature you want to inspect, project dimensions and delivery postcode through the inquiry page. Ask for the sample and courier charges as separate items."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Should the supplier cut a sample out of the selected slab?",
      "a": "First ask whether an identified offcut is available. If a new cut is proposed, review its location against your fabrication layout before authorizing it."
    }
  ]
},
{
  "slug": "patagonia-granite-paired-bedside-tables",
  "title": "Choosing Patagonia Granite for a Pair of Bedside Tables",
  "description": "Compare adjacent cuts for two Patagonia Granite bedside tops and request a matched-pair quote with numbered pieces and finished edges.",
  "date": "2026-12-12",
  "readTime": "2 min",
  "image": "/assets/images/products/patagonia-granite/patagonia-granite-slab-01-full.webp",
  "slabLink": {
    "href": "/slabs/patagonia-granite-slab-01/",
    "label": "View PAT-01 at full slab scale"
  },
  "intro": "Two bedside tops can come from the same slab and look unrelated once a bed separates them. Decide which feature should connect the pair before the workshop places the rectangles on the stone.",
  "sections": [
    {
      "heading": "Look at the pair from the foot of the bed",
      "paragraphs": [
        "Draw both tops with the bed between them. Label each front edge and the side facing the mattress. Place the lamp bases on the drawing. A crystal that seems dominant in a slab close-up may disappear entirely under a lamp."
      ]
    },
    {
      "heading": "Compare adjacent cuts with cuts from different areas",
      "paragraphs": [
        "Ask for two layouts on a numbered slab photograph. For the first, place both rectangles side by side across one mineral band. For the second, choose two areas with similar proportions of light and dark stone. Crop the four views at the same scale and compare the pairs with the lamp outlines in place. If one top will be rotated, show the rotated view before approving the edges."
      ],
      "image": {
        "src": "/assets/images/products/patagonia-granite/patagonia-granite-slab-01-detail.webp",
        "alt": "Detail of the light crystals and dark mineral areas in PAT-01",
        "caption": "Compare the size of each mineral feature with the visible area around the lamp."
      }
    },
    {
      "heading": "Price the two finished pieces together",
      "paragraphs": [
        "Send the length, depth, thickness, corner shape and exposed edges for each top through the inquiry form. Include the base drawings if the tops sit inside a frame. Ask the supplier to price both pieces, identify them as left and right on the approved drawing and confirm packing and delivery costs."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Does a matched pair require a bookmatched slab pair?",
      "a": "Adjacent cuts from one slab can share a band or color balance. If you want a mirrored pattern, request photographs of the specific paired faces and review them in their installed orientation."
    }
  ]
},
{
  "slug": "patagonia-granite-slab-repair-map",
  "title": "Buying Patagonia Granite Slabs With Visible Fill or Repairs",
  "description": "Request a repair map, match close-ups to the full Patagonia Granite slab and check the proposed cuts before agreeing on a purchase price.",
  "date": "2026-12-11",
  "readTime": "2 min",
  "image": "/assets/images/products/patagonia-granite/patagonia-granite-slab-01-detail.webp",
  "slabLink": {
    "href": "/slabs/patagonia-granite-slab-01/",
    "label": "Compare the PAT-01 full slab with its texture close-up"
  },
  "intro": "A line across a Patagonia Granite photograph can be difficult to interpret. Before you reserve a slab, ask the supplier to identify any known filled areas or repairs and show their location relative to your finished pieces. The images here illustrate the scale of the stone pattern and make no assessment of the condition of PAT-01.",
  "sections": [
    {
      "heading": "Give each area a reference number",
      "paragraphs": [
        "Circle the area on a copy of the full photograph. Label it A and ask for a close-up with a ruler and a second view with light falling across the surface. Ask what treatment the supplier has recorded there, including any work on the reverse. Keep the original photograph alongside the marked copy."
      ],
      "image": {
        "src": "/assets/images/products/patagonia-granite/patagonia-granite-slab-01-full.webp",
        "alt": "Full Patagonia Granite slab PAT-01 showing the position of contrasting mineral zones",
        "caption": "Use the complete slab as the reference for every detail photograph."
      }
    },
    {
      "heading": "Check what remains after fabrication",
      "paragraphs": [
        "Overlay the counter outline and cutouts. A mark inside the sink opening may disappear with the waste, while one crossing the finished front edge will remain in view. Ask your fabricator to review any area close to an opening or a joint and confirm whether an in-person inspection is needed."
      ]
    },
    {
      "heading": "Price the layout you would accept",
      "paragraphs": [
        "Send the marked photo, slab number, piece dimensions and exposed edges through the inquiry form. Request one quote using the proposed placement and another showing the cost of moving the cut away from the marked area. Ask whether the change requires another slab."
      ]
    }
  ],
  "faqs": [
    {
      "q": "What should I keep with the purchase order?",
      "a": "Attach the dated condition map, the agreed cut drawing and the supplier’s written description of any work still to be done."
    }
  ]
},
{
  "slug": "patagonia-granite-slab-photo-scale",
  "title": "Will the Crystal Pattern on a Patagonia Granite Slab Fit Your Island?",
  "description": "Use slab dimensions and a scaled island outline to check crystal size, position and usable edges before requesting a Patagonia Granite quote.",
  "date": "2026-12-10",
  "readTime": "2 min",
  "image": "/assets/images/products/patagonia-granite/patagonia-granite-slab-01-full.webp",
  "slabLink": {
    "href": "/slabs/patagonia-granite-slab-01/",
    "label": "View the full PAT-01 slab and its detail photograph"
  },
  "intro": "A close-up can show the boundary between a pale crystal and a dark mineral band. It tells you little about whether that whole crystal will survive an island cut. For that decision you need a photograph with a known scale.",
  "sections": [
    {
      "heading": "Get one photograph you can measure against",
      "paragraphs": [
        "Ask for a straight-on full-face image with the slab ID and measured length and height. Ask the shop to mark the usable boundary. If the left edge looks shorter than the right because the camera was at an angle, request a corrected layout from the shop before using the picture for measurements."
      ]
    },
    {
      "heading": "Test the feature against the finished outline",
      "paragraphs": [
        "For example, on a drawing at 1:20 scale, a 2,400 mm island is 120 mm long and a 600 mm sink opening is 30 mm long. Draw both at that scale. Slide the outline over the scaled slab and check which parts of the crystal fall under the sink, beyond the seating edge or inside the finished top. Label the seating side so the drawing cannot be read backwards."
      ]
    },
    {
      "heading": "Ask the fabricator to confirm the chosen crop",
      "paragraphs": [
        "Send the slab ID, island dimensions, cutout template and marked image with your inquiry. Ask for the shop drawing with the usable boundary, cutting allowances and finished outline shown separately. Request a price for that selection and ask whether a second proposed placement changes the amount of material required."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Can I approve the layout from a phone screenshot?",
      "a": "Use it to indicate your preferred area. For cutting approval, request the numbered slab drawing with dimensions, orientation and revision date."
    }
  ]
},
{
  "slug": "patagonia-granite-wall-panel-layout",
  "title": "Planning Patagonia Granite Wall Panels Around a TV",
  "description": "Mark the screen, panel joints and visible crystal bands on a numbered Patagonia Granite slab before requesting a feature wall quote.",
  "date": "2026-12-09",
  "readTime": "2 min",
  "image": "/assets/images/products/patagonia-granite/patagonia-granite-slab-01-full.webp",
  "slabLink": {
    "href": "/slabs/patagonia-granite-slab-01/",
    "label": "Inspect the PAT-01 slab photograph"
  },
  "intro": "A crystal near the center of a slab can disappear behind a television. To select stone for a media wall, start with the parts of the elevation you will actually see from the sofa.",
  "sections": [
    {
      "heading": "Mask the screen on the slab photograph",
      "paragraphs": [
        "Draw the finished wall to scale and mark the screen outline, console height and openings from the project drawings. Overlay the panel outlines on the numbered slab photo. Shade the area behind the screen. Compare how much of the strongest crystal remains visible above, below and beside it."
      ]
    },
    {
      "heading": "Compare the two side panels as a pair",
      "paragraphs": [
        "Ask for a front elevation with the left and right pieces shown in installation order. A dark band ending at the screen on one side may reappear higher on the other. Decide whether you want to follow that line across the screen or give each side its own distinct feature. Review the elevation at the intended viewing distance before selecting the cuts."
      ]
    },
    {
      "heading": "Request a panel-by-panel quote",
      "paragraphs": [
        "Send the wall elevation, screen size, slab reference, visible edge details and delivery location through the inquiry form. Ask for panel IDs, finished dimensions, slab count and separate cutting and packing costs. Have the installer confirm mounting and access requirements before releasing the drawings."
      ]
    }
  ],
  "faqs": [
    {
      "q": "What if the screen size changes?",
      "a": "Place the revised screen outline over the approved panel elevation. Review the exposed bands again and give the supplier the revised drawing number before cutting."
    }
  ]
},
{
  "slug": "patagonia-granite-round-table-layout",
  "title": "Choosing the Center of a Round Patagonia Granite Dining Table",
  "description": "Compare full-scale circle placements on a numbered Patagonia Granite slab and request a tabletop quote with the preferred pattern and edge detail.",
  "date": "2026-12-08",
  "readTime": "2 min",
  "image": "/assets/images/products/patagonia-granite/patagonia-granite-slab-01-full.webp",
  "slabLink": {
    "href": "/slabs/patagonia-granite-slab-01/",
    "label": "Inspect the full PAT-01 slab photograph"
  },
  "intro": "A rectangular slab photo can make a striking crystal look ideal for a dining table. Draw the finished circle over it and the same crystal may fall halfway outside the rim. Choose the circle placement before you approve the material.",
  "sections": [
    {
      "heading": "Compare two circles of the same diameter",
      "paragraphs": [
        "Ask the workshop to overlay the finished diameter on a scaled photo of the actual slab. In the first layout, center the most distinctive crystal. In the second, move it toward one side and leave a quieter center. Keep the slab ID and the outline visible on both proofs. A cropped close-up alone makes the two placements hard to compare."
      ]
    },
    {
      "heading": "Preview the top with the table set",
      "paragraphs": [
        "Trace a serving platter and a place setting on transparent paper and lay them over each proof at the same scale. If a centerpiece hides the feature you selected, the offset circle may show more stone during meals. Check where dark bands meet the rim from the seats and from the doorway."
      ]
    },
    {
      "heading": "Ask for a quote against the approved circle",
      "paragraphs": [
        "Send the circle diameter, numbered layout, base drawing, requested thickness, edge profile and delivery destination through the contact page. Ask the fabricator to confirm the attachment detail with the base supplier and price the finished top, packing and freight separately."
      ]
    }
  ],
  "faqs": [
    {
      "q": "How do I identify my preferred placement after the quote?",
      "a": "Ask for a dated drawing showing the slab ID, circle center and finished diameter. Reference that drawing when you approve the order."
    }
  ]
},
{
  "slug": "patagonia-granite-l-shaped-counter-seam",
  "title": "Where Should the Seam Go on an L-Shaped Patagonia Granite Counter?",
  "description": "Compare two corner seam layouts on a numbered Patagonia Granite slab before requesting a fabrication quote for an L-shaped kitchen counter.",
  "date": "2026-12-07",
  "readTime": "2 min",
  "image": "/assets/images/products/patagonia-granite/patagonia-granite-slab-01-full.webp",
  "slabLink": {
    "href": "/slabs/patagonia-granite-slab-01/",
    "label": "View the full PAT-01 slab and mineral detail"
  },
  "intro": "On an L-shaped counter, a dark mineral band can run straight toward the inside corner and stop abruptly on the return. Before choosing a joint, ask your fabricator which seam positions are feasible for the cabinet layout, access route and sink location. Then compare how the same slab reads in those positions.",
  "sections": [
    {
      "heading": "Draw the counter as you see it from the doorway",
      "paragraphs": [
        "Label the long run A and the return B. Mark the wall edges, front edges, sink and viewing direction. On a full photograph of the proposed slab, ask the shop to outline both pieces at the same scale. Keep each outline tied to its slab number so you can identify the exact material in a later revision."
      ]
    },
    {
      "heading": "Review the joint in two assembled views",
      "paragraphs": [
        "For each feasible seam location, request a plan view with the pieces placed edge to edge. Follow one distinct crystal or dark band toward the joint. Does its direction carry onto the return? If it ends abruptly, compare a layout that places a quieter patch at the corner. Inspect the narrow front strip as well as the broader area behind it.",
        "Ask whether either option changes the slab count or leaves too little material for a backsplash. A drawing that lines up the pattern may still need adjustment after the fabricator measures the room."
      ]
    },
    {
      "heading": "Request a quote for the layout you prefer",
      "paragraphs": [
        "Send the dimensioned plan, slab reference, preferred drawing revision, finished edge list and delivery postcode through the inquiry form. Ask the supplier to itemize material and fabrication and identify which seam positions still need site approval."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Can the shop turn the return through 90 degrees?",
      "a": "Ask to see that orientation on the numbered slab photo. Rotating the outline changes the vein direction and may also change whether the piece fits within the usable area."
    }
  ]
},

{
  "slug": "patagonia-granite-stair-tread-layout",
  "title": "Planning a Patagonia Granite Stair Tread Layout",
  "description": "Number the treads, map crystal placement across a flight and request a piece-by-piece fabrication quote before approving Patagonia Granite cuts.",
  "date": "2026-12-06",
  "readTime": "2 min",
  "image": "/assets/images/products/patagonia-granite/patagonia-granite-slab-01-full.webp",
  "slabLink": {
    "href": "/slabs/patagonia-granite-slab-01/",
    "label": "Inspect the PAT-01 full slab and mineral detail"
  },
  "intro": "A bold crystal can occupy most of one tread and disappear entirely from the next. Before reserving a slab for a staircase, decide how you want the flight to look from the foot of the stairs. That decision affects how the fabricator groups the cuts and how much usable material the layout requires.",
  "sections": [
    {
      "heading": "Read the proposed cuts in walking order",
      "paragraphs": [
        "Number the treads from the bottom up. Mark the front edge and the left side as seen by someone walking upstairs. Ask the workshop to place each numbered outline on the actual slab photo, then arrange the cropped views in stair order. For a turning flight, add an arrow at the landing so that a piece cannot be approved in reverse."
      ]
    },
    {
      "heading": "Compare a continuous band with evenly distributed movement",
      "paragraphs": [
        "If a dark band crosses three neighboring cuts, line up those crops to see whether the band carries across the flight. Then try moving the strongest crystal to the landing and using quieter pieces for the treads. Have the supplier show the slab count for each option. Include riser faces in the drawing when they will be finished in the same material."
      ]
    },
    {
      "heading": "Send a numbered schedule for pricing",
      "paragraphs": [
        "For each piece, list the dimensions from the project drawings, quantity, exposed ends and requested finish. Ask for separate figures for slab material, front-edge work and packing in installation order. Have your project team supply the required stair details and finish specification before releasing the layout for fabrication."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Can several treads share one item number?",
      "a": "They can share a dimension code for pricing. Give each finished piece its own location number when its mineral pattern or exposed end determines where it belongs."
    }
  ]
},

{
  "slug": "patagonia-granite-edge-sample",
  "title": "Choosing a Patagonia Granite Edge from a Finished Sample",
  "description": "Compare a straight exposed edge with a built-up edge on Patagonia Granite and ask your fabricator for a quote based on the actual slab.",
  "date": "2026-12-05",
  "readTime": "2 min",
  "image": "/assets/images/products/patagonia-granite/patagonia-granite-slab-01-full.webp",
  "intro": "A face photograph shows the pattern from above. At a breakfast counter, the edge is often the first part you see. Turn the slab photograph so the seating edge faces you and mark the exact strip you want to evaluate.",
  "sections": [
    {
      "heading": "Ask for two views of one finished corner",
      "paragraphs": [
        "Ask the workshop to photograph the top and front of an edge sample together. Include a ruler in the side view and identify the source slab or offcut. A polished edge cut across a large crystal may look quite different from an edge through the finer background on the same slab. Use the sample to approve the shape and finish, then use the slab drawing to approve the visible pattern."
      ]
    },
    {
      "heading": "Compare a single thickness with a built-up edge",
      "paragraphs": [
        "For a straight exposed edge, record the slab thickness and the treatment of the top corner. For a deeper-looking front, ask the fabricator to show the joint and the underside from the seating side. On a striped section, request a drawing showing which strip supplies the front. A deeper face can use material that would otherwise have been available for a return."
      ]
    },
    {
      "heading": "Request prices for the same run length",
      "paragraphs": [
        "Send the marked slab photo, edge length, number of exposed ends and desired finished depth. Ask for two line items covering the same corners and finished ends. Request the extra material allowance separately so you can compare the full cost of each profile."
      ]
    }
  ],
  "faqs": [
    {
      "q": "What if the sample comes from another slab?",
      "a": "Label it as a profile reference. Ask for a close-up along the proposed cut line on the numbered slab before approving the color and mineral pattern at the edge."
    }
  ],
  "slabLink": {
    "href": "/slabs/patagonia-granite-slab-01/",
    "label": "View the PAT-01 slab face and detail"
  }
},

{
  "slug": "patagonia-granite-reception-desk",
  "title": "Selecting Patagonia Granite for a Reception Desk Front",
  "description": "Map the visible desk front, corner and signage onto numbered Patagonia Granite slabs before requesting fabrication prices.",
  "date": "2026-12-04",
  "readTime": "2 min",
  "image": "/assets/images/products/patagonia-granite/patagonia-granite-slab-01-full.webp",
  "intro": "A reception desk is usually seen from the entrance, at eye level with its front panels. Before choosing a slab, draw that first view. A crystal cluster that looks impressive on the full slab may sit behind the logo or below the recess at the base.",
  "sections": [
    {
      "heading": "Make an elevation with the sign in place",
      "paragraphs": [
        "Mark the counter line, finished floor, recessed base and sign at their actual sizes. Place this elevation over a straight-on slab photograph. Ask for two crops, one with a quiet field behind the lettering and one that brings the strongest crystal toward the approach side. Print both at the same scale and check which sign reads more clearly."
      ]
    },
    {
      "heading": "Quote the visible faces separately",
      "paragraphs": [
        "Label the main face, side return and transaction top. Specify the exposed ends and show which junction customers see first. Request a marked drawing for approval and separate material, fabrication and packing prices. Include the destination and ask the workshop to identify the actual slab IDs available for this layout."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Which drawing should I send first?",
      "a": "Send a front elevation with the logo outline, overall dimensions and the return marked left or right as seen from the entrance. Add the sign dimensions and mounting position so the workshop can show which parts of the pattern will remain visible."
    }
  ]
},

{
  "slug": "patagonia-granite-tabletop-template",
  "title": "Choosing Patagonia Granite for a Round Dining Table",
  "description": "Use a full-size circle to compare crystal placement on a numbered slab before ordering a custom Patagonia Granite tabletop.",
  "intro": "A rectangular slab photo can hide an awkward detail about a round table. The corners disappear, and a mineral cluster that balances the full rectangle may sit partly outside the finished circle.",
  "date": "2026-11-28",
  "readTime": "2 min",
  "image": "/assets/images/products/patagonia-granite/patagonia-granite-slab-01-full.webp",
  "sections": [
    {
      "heading": "Compare two positions on the same slab",
      "paragraphs": [
        "Ask for a straight-on photograph with usable dimensions. Draw two circles of the finished diameter at the same scale. Mark the portion facing the room entrance and compare the rings around the perimeter. A bold band cut off at the rim can read differently from the same band crossing the center."
      ]
    },
    {
      "heading": "Quote the finished top",
      "paragraphs": [
        "Send the diameter, edge profile, preferred circle and a drawing of the base to the fabricator. Ask for a separate line for edge finishing and a marked photo identifying the approved piece."
      ]
    }
  ],
  "faqs": [
    {
      "q": "What should I include with my request?",
      "a": "Send the diameter, edge profile, preferred circle and a drawing of the base to the fabricator. Ask for a separate line for edge finishing and a marked photo identifying the approved piece."
    }
  ]
},
{
  "slug": "patagonia-granite-bookmatch-pair",
  "title": "How to Verify a Bookmatched Patagonia Granite Slab Pair",
  "description": "Check face orientation, usable dimensions and the proposed center seam before reserving a pair for a feature wall.",
  "intro": "Two consecutive slab numbers are a starting point for a bookmatched wall. What you need to approve is the view of the two finished faces beside each other.",
  "date": "2026-11-28",
  "readTime": "2 min",
  "image": "/assets/images/products/patagonia-granite/patagonia-granite-slab-01-full.webp",
  "sections": [
    {
      "heading": "Ask for a paired photograph",
      "paragraphs": [
        "Have the supplier label the left and right pieces and show both polished faces in installation orientation. A digitally mirrored copy of one photograph cannot show where the second cut changes the crystal outline. Follow one distinctive crystal across the proposed center joint."
      ]
    },
    {
      "heading": "Mark the final wall outline",
      "paragraphs": [
        "Send wall height, panel widths and the location of fittings. Ask for the cropped elevation with slab numbers visible and compare usable height on both sides. Include your preferred seam position when requesting a pair."
      ]
    }
  ],
  "faqs": [
    {
      "q": "What should I include with my request?",
      "a": "Send wall height, panel widths and the location of fittings. Ask for the cropped elevation with slab numbers visible and compare usable height on both sides. Include your preferred seam position when requesting a pair."
    }
  ]
},
{
  "slug": "patagonia-granite-offcut-selection",
  "title": "Buying a Patagonia Granite Remnant for a Small Project",
  "description": "Check usable shape, finish and orientation before buying a Patagonia Granite offcut for a shelf or side table.",
  "intro": "A remnant advertised by its longest dimensions may include a notch from an earlier cut. A rectangle drawn through that notch can make a small project appear to fit when it does not.",
  "date": "2026-11-28",
  "readTime": "2 min",
  "image": "/assets/images/products/patagonia-granite/patagonia-granite-slab-01-full.webp",
  "sections": [
    {
      "heading": "Measure the usable outline",
      "paragraphs": [
        "Send a paper template or dimensioned drawing. Ask for a face photo with a ruler and all edges visible. Include the corner radius and the edge that will face the room. Have the shop overlay your piece inside the usable outline and confirm the finishing allowance."
      ]
    },
    {
      "heading": "Ask for the price of the finished piece",
      "paragraphs": [
        "Separate the cost of the remnant from cutting, polishing exposed edges, packing and delivery. Ask whether the quoted offcut is still available and request an updated photo before authorizing work."
      ]
    }
  ],
  "faqs": [
    {
      "q": "What should I include with my request?",
      "a": "Separate the cost of the remnant from cutting, polishing exposed edges, packing and delivery. Ask whether the quoted offcut is still available and request an updated photo before authorizing work."
    }
  ]
},

{
  "slug": "patagonia-granite-waterfall-island-layout",
  "title": "Patagonia Granite Waterfall Islands: How to Approve the Slab Layout",
  "description": "See how to mark a Patagonia Granite slab photo, compare waterfall returns and request a dimensioned cutting layout for a kitchen island.",
  "date": "2026-11-28",
  "readTime": "2 min",
  "image": "/assets/images/products/patagonia-granite/patagonia-granite-slab-01-full.webp",
  "intro": "A striking crystal on the slab can disappear into a sink cutout. Before reserving material, mark the seating side, sink and both waterfall ends on your island plan. Label the left and right ends as seen from the same point in the room. Send that drawing to the supplier with your request for numbered slab photos.",
  "sections": [
    {
      "heading": "Read the corner from two directions.",
      "paragraphs": [
        "Ask for a scaled overlay on the full slab, then ask to see the end panel drawn upright beneath the top. Follow one dark band across the corner. Material removed during cutting can interrupt the line. If both corners cannot align, identify which end guests see from the entrance and compare layouts for that view."
      ]
    },
    {
      "heading": "Request a layout you can approve.",
      "paragraphs": [
        "Include your island dimensions, end heights, cutout locations and destination. Ask for slab identification, orientation arrows, seam positions and separate pricing for the finished returns."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Which waterfall corner should take priority?",
      "a": "Mark the approach from the entrance and the seating side on the plan so the fabricator can prioritize the more visible junction."
    }
  ]
},
{
  "slug": "patagonia-granite-backlit-slab-video",
  "title": "Buying Backlit Patagonia Granite: What to Ask for in a Slab Video",
  "description": "Compare backlit Patagonia Granite slabs using identifiable photos, consistent lighting and a marked panel outline before ordering a bar or reception front.",
  "date": "2026-11-28",
  "readTime": "2 min",
  "image": "/assets/images/products/patagonia-granite/patagonia-granite-slab-01-full.webp",
  "intro": "A glowing close-up may show only a corner of the slab. For a reception desk or bar, start with the full slab under ordinary lighting. Ask the supplier to include the slab number and mark the panel outline on a copy of the photograph. Check whether the translucent area falls within the piece you intend to buy.",
  "sections": [
    {
      "heading": "Compare the same view twice.",
      "paragraphs": [
        "Request a fixed camera position while a light is switched on behind the stone. Ask for the thickness, light source and approximate distance behind the slab. Two videos shot with different exposure settings are difficult to compare. If the camera adjusts automatically, ask to see the material beside an unlit reference in the same frame."
      ]
    },
    {
      "heading": "Move from the video to a quote.",
      "paragraphs": [
        "Send the visible panel dimensions, finish, viewing side and destination. Request separate figures for slab material and cut-to-size fabrication. Have your installer assess a sample with the proposed backing and light spacing before approving the final lighting design."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Which part of the slab should be light-tested?",
      "a": "Mark the outline of the finished panel on the numbered slab photograph and ask to see that area under both lighting conditions."
    }
  ]
},

  {
    slug: 'patagonia-granite-slabs-buying-guide',
    title: 'Patagonia Granite Slabs: Selection, Thickness & Buying Guide',
    description: 'How to compare Patagonia Granite slabs, confirm current lots, choose thickness and plan fabrication for international projects.',
    date: '2026-07-14', readTime: '8 min',
    image: '/assets/images/products/patagonia-granite/patagonia-granite-slab-01-full.webp',
    intro: 'Patagonia Granite is purchased slab by slab. Its oversized crystals, translucent areas and contrasting mineral fields make every block—and every cut—different. The safest buying process begins with real slab photographs and ends with an approved layout.',
    sections: [
      { heading: 'What makes Patagonia Granite different?', paragraphs: ['Patagonia is a dramatic Brazilian pegmatitic granite. Instead of a fine, repeating grain, it often contains very large feldspar and quartz crystals, dark mineral fragments and areas that may transmit light. This is why it works so well for signature islands, backlit walls and collectible tables—and why a small sample cannot represent a full slab.'], bullets: ['Oversized mineral crystals and natural void-like movement', 'Strong variation between slabs and bundles', 'Potentially translucent quartz areas that should be light-tested', 'Best results when the final cuts are composed before fabrication'] },
      { heading: 'How to select a current slab lot', paragraphs: ['Ask for straight-on photographs of every candidate slab, close-up videos, available dimensions, thickness, finish and lot or bundle references. For multi-slab projects, compare the slabs together. Confirm whether consecutive slabs are available if bookmatching or visual continuity matters.'], bullets: ['Mark the focal zone before placing sinks or cooktops', 'Review seams, waterfall returns and edge direction', 'Reserve enough material for breakage and pattern alignment', 'Confirm the exact slabs again before cutting'] },
      { heading: '18 mm, 20 mm or 30 mm?', paragraphs: ['Thickness is a design and engineering decision, not simply a quality rank. Twenty-millimetre material is common for wall panels and contemporary built-up edges; 30 mm creates a heavier visual line and may suit freestanding islands. Final support, span and reinforcement must be reviewed by the local fabricator or project engineer.'] },
      { heading: 'What should a supplier quotation include?', paragraphs: ['A useful quotation separates slab material, fabrication, packing and freight assumptions. Send drawings or a cut list whenever possible. For custom work, identify finished dimensions, edge profiles, cutouts, surface finish, visible faces, destination port and target delivery date.'] },
    ],
    faqs: [
      { q: 'Are the slabs shown live inventory?', a: 'They are representative real slab selections. Lots change quickly, so contact TM Stone for current photos, quantities and updated dimensions.' },
      { q: 'Can Patagonia Granite be backlit?', a: 'Some quartz-rich areas can transmit light, but each slab needs a lighting test and a panel/structure plan before fabrication.' },
      { q: 'Can multiple slabs be bookmatched?', a: 'Sometimes. Availability depends on consecutive cuts from the same block, so request bundle information and confirm the proposed layout.' },
    ]
  },
  {
    slug: 'patagonia-granite-countertops-kitchens',
    title: 'Patagonia Granite Countertops: Is It Right for a Kitchen?',
    description: 'A practical guide to Patagonia Granite kitchen islands, countertop performance, layout, finish, care and fabrication decisions.',
    date: '2026-07-14', readTime: '7 min',
    image: '/assets/images/applications/patagonia-granite-kitchen-island-02-site.webp',
    intro: 'Patagonia Granite can create an extraordinary kitchen, but it should be treated as a composed natural surface rather than a repeatable countertop color. The strongest projects coordinate slab choice, support, seams, cutouts and finish from the beginning.',
    sections: [
      { heading: 'Where it performs best', paragraphs: ['Granite is widely used on heavily used surfaces because of its durability and abrasion resistance. Patagonia offers the same natural-stone practicality with a far more expressive mineral scale. It is especially effective on waterfall islands, full-height backsplashes and large focal counters.'], bullets: ['Island faces with uninterrupted crystal fields', 'Backsplashes cut from the same or adjacent slab', 'Bar tops and dining tables with a single focal composition', 'Feature panels where optional backlighting can be tested'] },
      { heading: 'Plan the slab before the room', paragraphs: ['Start with a scaled drawing over the slab photograph. Place sinks and cooktops away from the most valuable focal crystals when possible. Review every seam and return. A beautiful slab can lose its impact when the layout is decided only after templating.'] },
      { heading: 'Polished, honed or leathered?', paragraphs: ['A polished finish strengthens color, contrast and reflectivity. Honed surfaces feel calmer and reduce glare, while leathered finishes add tactile depth. The right choice depends on the actual slab, expected use and cleaning routine. Request a finished sample or test area before approving a large order.'] },
      { heading: 'Care without overpromising', paragraphs: ['Use pH-neutral stone cleaner or mild soap and water, blot spills promptly and use trivets and cutting boards. A penetrating treatment may improve stain resistance, but it does not make stone stain-proof. Ask the fabricator which treatment was applied and follow the product instructions.'] },
    ],
    faqs: [
      { q: 'Is Patagonia Granite durable enough for daily kitchens?', a: 'Granite is commonly selected for kitchens and other heavily used surfaces. Proper fabrication, support, installation and routine care remain essential.' },
      { q: 'Will every countertop look like the sample?', a: 'No. Large-scale natural variation is a defining feature. Approve the exact slab and layout, not only a hand sample.' },
      { q: 'Should it be sealed?', a: 'The need depends on the slab and factory treatment. A suitable impregnator can improve stain resistance; consult the supplier and sealer manufacturer.' },
    ]
  },
  {
    slug: 'patagonia-granite-price-factors',
    title: 'Patagonia Granite Price: 9 Factors Behind a Real Quote',
    description: 'Understand what changes Patagonia Granite slab and fabricated-project pricing without relying on an outdated single price per square foot.',
    date: '2026-07-14', readTime: '6 min',
    image: '/assets/images/products/patagonia-granite/patagonia-granite-slab-13-full.webp',
    intro: 'There is no durable single price for Patagonia Granite. The material is graded slab by slab, while the finished project depends on yield, layout, cut complexity, packing and destination. A useful quote starts with the actual lot and project drawings.',
    sections: [
      { heading: 'The nine cost drivers', paragraphs: ['The largest differences often come from material character and project yield rather than the nominal square metre alone.'], bullets: ['Block and slab grade', 'Crystal scale, clarity and color balance', 'Slab dimensions and thickness', 'Current lot availability', 'Polished, honed, leathered or specialty finish', 'Bookmatch or backlight selection', 'Cutouts, mitres, curved work and edge profiles', 'Packing method and breakage allowance', 'Freight, port and delivery timing'] },
      { heading: 'Slab price versus finished project price', paragraphs: ['Slab supply covers selected raw material. A fabricated quote may add cutting, resin or reinforcement decisions, edge work, dry layout, inspection and export packing. Local installation is normally a separate scope handled by the destination fabricator or contractor.'] },
      { heading: 'How to get a comparable quote', paragraphs: ['Send the same information to every supplier: selected slab references or visual target, thickness, finish, net and gross quantities, drawings, cutouts, edge details, packing requirements and destination. Quotes without matching scope are not truly comparable.'] },
      { heading: 'Avoid false economy', paragraphs: ['A low slab price can be offset by poor yield, unplanned seams, damage, weak packing or unsuitable color variation. For statement stone, the lowest-risk purchase is the one that confirms the exact slabs and fabrication plan before production.'] },
    ],
    faqs: [
      { q: 'Can I get a price from room area only?', a: 'You can get a rough starting point, but a reliable quote needs slab choice, drawings, thickness, finish, edge details and destination.' },
      { q: 'Why do two Patagonia slabs cost differently?', a: 'Natural grade, crystal composition, slab size, thickness, rarity, current lot and visual demand can all affect pricing.' },
      { q: 'Does the quote include installation?', a: 'Export factory quotes generally cover material or fabrication and packing. Local templating and installation should be confirmed separately.' },
    ]
  },
  {
    slug: 'patagonia-granite-colors-slab-variations',
    title: 'Patagonia Granite Colors: How to Choose White, Gold, Rose, Blue and High-Contrast Slabs',
    description: 'Compare Patagonia Granite colors, including ivory, gold, rose, grey, blue-toned and high-contrast slabs. Learn how finish, light and slab selection change the final result.',
    date: '2026-07-16', readTime: '11 min',
    image: '/assets/images/stone-guide/patagonia-granite-colors-slab-variations-hero.webp',
    intro: 'Patagonia Granite does not have one fixed color. Depending on the block and slab, it may show ivory, cream, champagne, honey gold, blush pink, silver grey, charcoal, black and occasional blue-grey or smoky crystal zones. These labels are useful for searching and shortlisting, but the final purchase should always be based on the exact slab face, finish and lighting test.',
    sections: [
      {
        heading: 'Why Patagonia Granite can look completely different from one slab to another',
        paragraphs: [
          'Patagonia Granite is selected for the opposite reason that a uniform engineered surface is selected: it does not repeat. The stone is commonly described in the trade as a Brazilian pegmatitic granite, which means its visual structure is built around unusually large mineral crystals rather than a small, even grain.',
          'Quartz-rich areas, oversized feldspar, dark mineral fragments and naturally healed fissures can form a composition that looks more like an abstract landscape than a conventional countertop pattern. One bundle may be quiet and creamy, while another may show black graphic fragments, rose feldspar, silver fractures or concentrated honey-gold zones.',
          'A small sample is useful for checking polish, texture and local mineral character, but it cannot reliably represent the color balance of a full Patagonia stone slab. For islands, walls and hospitality projects, review the full face and compare all candidate slabs together before assigning cuts.'
        ],
        image: { src: '/assets/images/stone-guide/patagonia-granite-quartz-feldspar-crystal-detail.webp', alt: 'Close-up of quartz, feldspar and dark crystals in Patagonia Granite', caption: 'Large quartz, feldspar and dark minerals are the reason Patagonia Granite color changes so much from slab to slab.' }
      },
      {
        heading: 'What colors are common in Patagonia Granite?',
        paragraphs: [
          'The most practical way to discuss Patagonia Granite colors is by visual family. These categories help designers and buyers describe what they want, but they should not replace current slab photos, lot references or dimensions.'
        ],
        table: {
          headers: ['Color family', 'Typical visual character', 'Often works well for', 'Useful pairing direction'],
          rows: [
            ['Ivory and cream', 'Soft pale field, milky quartz, restrained dark movement', 'Large kitchens, calm feature walls, residential islands', 'Warm white, white oak, walnut, mushroom'],
            ['Champagne and gold', 'Honey, beige or warm feldspar with gold-toned movement', 'Luxury islands, bars, hotel reception desks', 'Walnut, bronze, warm plaster, charcoal'],
            ['Rose and blush', 'Pink or peach feldspar within ivory, grey or black crystals', 'Statement furniture, bathrooms, boutique hospitality', 'Walnut, burgundy accents, warm grey, brushed brass'],
            ['Silver and grey', 'Cooler quartz, smoky areas, graphite fractures, lower warmth', 'Modern kitchens, offices, monochrome interiors', 'Charcoal, light oak, stainless steel, muted blue'],
            ['Blue-toned and smoky', 'Blue-grey or cool translucent areas mixed with darker minerals', 'Backlit walls, bars, contemporary focal panels', 'Black, smoked oak, cool metal, indirect lighting'],
            ['Black-and-white high contrast', 'Graphic dark fragments against pale crystal fields', 'Sculptural islands, fireplaces, gallery-like walls', 'Minimal cabinetry, simple floors, controlled lighting']
          ]
        },
        image: { src: '/assets/images/stone-guide/patagonia-granite-colors-slab-variations-hero.webp', alt: 'Patagonia Granite slabs in ivory, gold, rose and high-contrast colors', caption: 'Color names are descriptive. The exact slab face matters more than the trade label.' }
      },
      {
        heading: 'Ivory, cream, gold, rose and grey Patagonia slabs',
        paragraphs: [
          'Ivory-dominant slabs are often the easiest Patagonia variation to integrate into residential kitchens. Their pale field keeps the room bright while oversized crystals still create a one-of-one focal surface. Some slabs appear cloud white from a distance and reveal champagne, smoky or black mineral detail only when viewed closer.',
          'Patagonia Gold Granite is usually a commercial description for slabs with a stronger concentration of honey, amber, champagne or golden feldspar. It is not a single standardized quarry grade. One supplier may use the name for a creamy warm slab, while another may use it for a darker, richer and more dramatic slab.',
          'Rose and blush Patagonia slabs contain pink, peach or salmon-toned feldspar mixed with pale quartz and darker mineral fragments. These tones are sensitive to surrounding materials, so cabinet samples and lighting should be reviewed beside the actual slab.',
          'Grey-dominant Patagonia can range from pale silver clouding to smoky quartz, graphite fractures and broad black mineral areas. It often works in modern interiors where the client wants the mineral scale of Patagonia without a strongly golden overall tone.'
        ],
        image: { src: '/assets/images/stone-guide/patagonia-gold-granite-champagne-slab.webp', alt: 'Patagonia Gold Granite slab with champagne feldspar and dark crystals', caption: 'Gold and champagne Patagonia slabs should be approved by real slab reference, not by color name alone.' }
      },
      {
        heading: 'What does Patagonia Blue Granite mean?',
        paragraphs: [
          'Patagonia Blue Granite is another non-standard commercial name. It may refer to a slab with blue-grey quartz, cool smoky zones, silver mineral movement or dark areas that appear blue under certain lighting. The blue may be subtle in neutral daylight and stronger under cool LEDs or backlighting.',
          'Buyers should ask for daylight photographs, neutral indoor photographs and a short video that moves across the polished surface. If the project depends on a clearly blue effect, the exact slab should be viewed with the proposed lighting system. A name on a quotation is not enough to guarantee the final color impression.'
        ],
        image: { src: '/assets/images/stone-guide/patagonia-blue-granite-cool-grey-slab.webp', alt: 'Patagonia Blue Granite slab with cool grey quartz and dark mineral movement', caption: 'Blue-toned Patagonia is usually a cool grey or smoky visual effect, not a standardized geological category.' }
      },
      {
        heading: 'Translucent areas are a lighting characteristic, not a separate color',
        paragraphs: [
          'Some Patagonia slabs contain quartz-rich areas that transmit light. Without backlighting, these zones may look milky white, smoky, pale gold or grey. With a suitable light source behind the panel, the same areas can become luminous and reveal internal crystal boundaries that are not visible in normal front lighting.',
          'Translucency must be tested slab by slab. The lighting system, panel thickness, backing, adhesive color, support structure, ventilation and maintenance access all affect the result. The safest process is to test the exact slab with the proposed light color and panel build-up before fabrication.'
        ],
        image: { src: '/assets/images/stone-guide/patagonia-granite-front-lit-backlit-comparison.webp', alt: 'Patagonia Granite slab shown with front lighting and backlighting', caption: 'Backlighting can change the perceived color, so the exact slab and lighting system should be tested together.' }
      },
      {
        heading: 'How surface finish changes the perceived color',
        paragraphs: [
          'Color selection should never be separated from finish selection. A polished, honed or leathered surface can make the same slab read differently because each finish changes reflection, contrast, tactile depth and the visibility of handling marks.'
        ],
        table: {
          headers: ['Finish', 'Color effect', 'Best visual use', 'Approval note'],
          rows: [
            ['Polished', 'Strongest color saturation, contrast and crystal depth; reflects light', 'Luxury islands, tables, reception counters, backlit focal areas', 'Review glare, window reflections and edge polish'],
            ['Honed', 'Softer, calmer and lower contrast; may make warm tones look more muted', 'Organic modern kitchens, matte interiors, quiet walls', 'Test oil and handling visibility on the actual slab'],
            ['Leathered', 'Adds texture and shadow; dark minerals may feel deeper and less formal', 'Bars, tactile furniture, hospitality accents', 'Approve texture consistency and cleaning expectations'],
            ['Antique or specialty', 'Can significantly alter contrast, touch and apparent color', 'Custom architectural features', 'Require a physical sample or test area before full production']
          ]
        },
        image: { src: '/assets/images/stone-guide/patagonia-granite-polished-honed-finish-comparison.webp', alt: 'Polished and honed Patagonia Granite finish comparison', caption: 'Finish changes how much color, contrast and reflection the slab shows in the room.' }
      },
      {
        heading: 'How to match Patagonia Granite colors with cabinets and interiors',
        paragraphs: [
          'The strongest interiors do not select a cabinet color from the trade name Patagonia. They select it from the actual slab. Identify the slab dominant field, secondary mineral tone and darkest accent, then decide which of those three should be repeated in the room.',
          'Warm white and mushroom cabinets are flexible with ivory, champagne and rose Patagonia slabs. White oak supports creamy and grey slabs while keeping the room relaxed. Walnut is one of the most reliable partners for gold, rose and black Patagonia, and charcoal cabinetry can frame pale crystal fields with a more gallery-like effect.',
          'Muted olive, blue-grey and burgundy can also work when those tones already appear subtly within the slab. The rule is simple: sample beside the stone rather than select from a screen.'
        ],
        image: { src: '/assets/images/stone-guide/patagonia-granite-cabinet-color-palette.webp', alt: 'Cabinet color palette for Patagonia Granite slabs', caption: 'A material palette should be built from the reserved slab, not from a generic Patagonia color name.' }
      },
      {
        heading: 'How to approve the exact color before ordering',
        paragraphs: [
          'A Patagonia color description should begin the conversation, not complete the purchase. Whether the request is for white Patagonia Granite, Patagonia Gold Granite, Patagonia Blue Granite or a black-and-white slab, use a repeatable approval process.'
        ],
        bullets: [
          'Request a straight-on full-slab photograph with all four edges visible and no dramatic color filter.',
          'Ask for the slab number, bundle or lot reference, dimensions, thickness, finish and available quantity.',
          'Review close-up images of pale fields, dark minerals, fissures, crystal boundaries, resin-filled areas and slab edges.',
          'Ask for a short video under neutral lighting so reflection and crystal depth can be judged.',
          'For a multi-slab project, request a group photograph or digital contact sheet showing candidate slabs together.',
          'For a backlit project, test the exact slab with the intended LED color temperature and panel system.',
          'Approve a scaled cut layout before fabrication, especially for waterfall sides, large openings, seams and bookmatched panels.',
          'Confirm the same slab references again before cutting and include them in the final quotation or production approval.'
        ],
        image: { src: '/assets/images/stone-guide/patagonia-granite-current-slab-lot-selection.webp', alt: 'Current Patagonia Granite slab selection with lot references', caption: 'Current lot photos, slab references and dimensions turn color preference into a real buying decision.' }
      },
      {
        heading: 'Planning color across more than one slab',
        paragraphs: [
          'Color consistency in Patagonia does not mean forcing every slab to look identical. It means selecting slabs that can form a coherent composition. For a large island and backsplash, one slab may carry the focal movement while another provides a quieter supporting field.',
          'Before ordering, identify how many full slabs the project truly needs after allowing for cutouts, seam alignment, breakage risk and reserve material. Ask the supplier to mark slab orientation and confirm whether the photographs show the polished face.',
          'The digital layout should be followed by a factory dry layout for fabricated work. This lets the buyer review color transition between the island top, waterfall sides, backsplash, vanity pieces or wall panels before the pieces are packed.'
        ],
        image: { src: '/assets/images/stone-guide/patagonia-granite-dry-layout-color-continuity.webp', alt: 'Patagonia Granite dry layout showing color and crystal continuity', caption: 'Dry layout helps control color flow, focal crystals, seams and orientation before packing.' }
      },
      {
        heading: 'Common color-selection mistakes',
        paragraphs: [
          'Most costly color mistakes happen before cutting begins. A slab can be beautiful and still be wrong for the room if the buyer approves only a name, a sample or an edited photograph.'
        ],
        bullets: [
          'Choosing from a small sample and assuming the full slab will have the same balance of white, gold, black or rose.',
          'Treating Patagonia Gold, Patagonia Blue or similar trade names as standardized grades across different suppliers.',
          'Approving a heavily edited photograph with boosted warmth, contrast or blue saturation.',
          'Ignoring finish: a honed slab can look calmer and lighter than the same slab polished.',
          'Selecting cabinetry before the actual slab is reserved, then discovering that the undertones conflict.',
          'Buying multiple slabs without comparing them together or confirming bundle sequence.',
          'Placing sinks, cooktops or seams through the most valuable mineral focal point.',
          'Assuming every translucent zone will light evenly without testing the proposed LED and backing system.'
        ]
      }
    ],
    comparison: {
      title: 'Patagonia Granite color selection checklist',
      headers: ['Decision', 'What to confirm', 'Why it matters'],
      rows: [
        ['Dominant color', 'Ivory, gold, rose, grey, blue-toned or high-contrast', 'Defines the room palette and search description'],
        ['Exact slab', 'Straight-on photos, slab number, lot and dimensions', 'Commercial names do not repeat consistently'],
        ['Mineral scale', 'Location of large crystals and dark fragments', 'Affects cutouts, seams and visual balance'],
        ['Finish', 'Polished, honed, leathered or specialty sample', 'Changes perceived color, gloss and maintenance'],
        ['Lighting', 'Daylight, ambient light and optional backlight test', 'Cool or warm light can change the color impression'],
        ['Multi-slab match', 'Group photo, consecutive cuts and orientation', 'Prevents unexpected shifts across large projects'],
        ['Layout', 'Scaled cutting plan and dry layout', 'Protects focal zones and color continuity'],
        ['Approval', 'Signed slab references and final production confirmation', 'Reduces substitution and communication risk']
      ]
    },
    faqs: [
      { q: 'What color is Patagonia Granite?', a: 'Patagonia Granite can contain ivory, cream, champagne, gold, rose, silver, grey, black and occasional blue-grey or smoky zones. The balance varies significantly from slab to slab, so the exact full slab should be approved rather than relying on one generic color description.' },
      { q: 'Is Patagonia Granite mostly white or gold?', a: 'Both versions exist. Some slabs have a pale ivory or cloud-white field with restrained dark crystals, while others contain stronger honey, champagne or golden feldspar. The trade name alone does not identify the color balance.' },
      { q: 'What is Patagonia Gold Granite?', a: 'Patagonia Gold is generally a commercial description for a Patagonia slab with more prominent warm gold, amber, beige or champagne mineral areas. It is not a universal geological grade, and appearances can differ between suppliers and bundles.' },
      { q: 'What is Patagonia Blue Granite?', a: 'Patagonia Blue usually describes a cooler slab with blue-grey, silver or smoky quartz zones. The blue effect may depend on lighting and polish, so buyers should review neutral-light images and test the exact slab when color is critical.' },
      { q: 'Are Patagonia Granite color names standardized?', a: 'No. Names such as Gold, Blue, Rose, White or Glace may be used differently by quarries, processors and distributors. Use the name for searching, then purchase by exact slab number, photographs, dimensions, finish and lot reference.' },
      { q: 'Can Patagonia Granite be backlit?', a: 'Some quartz-rich zones can transmit light, but translucency varies within and between slabs. Backlighting should be tested on the exact slab with the intended LED color, thickness, backing and panel construction before cutting.' },
      { q: 'Does a polished finish make Patagonia Granite look darker?', a: 'Polishing usually increases reflection, saturation and contrast, so dark minerals may appear deeper and gold or rose areas may look richer. Honing reduces glare and often softens the overall color effect.' },
      { q: 'What cabinet colors work with Patagonia Granite?', a: 'Warm white, mushroom, white oak, walnut and charcoal are versatile starting points. Muted olive, blue-grey and burgundy can also work when those tones appear in the actual slab. Always review physical samples beside the reserved slab.' },
      { q: 'Can a small sample represent a Patagonia slab?', a: 'A sample can show finish and local mineral detail, but it cannot represent the full composition of a large-crystal stone. Approve full-slab images and a scaled layout for islands, walls and multi-piece projects.' },
      { q: 'How should multiple Patagonia slabs be matched?', a: 'Request consecutive slabs or a coordinated bundle where possible, compare them in one group image and approve orientation before fabrication. Matching may focus on color continuity, mirrored bookmatching or a deliberate focal-supporting composition.' },
    ]
  },
  {
    slug: 'patagonia-granite-care-sealing',
    title: 'Patagonia Granite Care & Sealing Guide',
    description: 'How to clean, protect and maintain Patagonia Granite countertops, walls, tables and floors with practical natural-stone care habits.',
    date: '2026-07-14', readTime: '6 min',
    image: '/assets/images/hero/patagonia-granite-texture-close-up-03.webp',
    intro: 'Patagonia Granite is durable natural stone, but durability does not mean zero maintenance. The best routine is simple: identify the finish and treatment, clean gently, act quickly on spills and avoid harsh chemicals or thermal shock.',
    sections: [
      { heading: 'Daily cleaning', paragraphs: ['Use warm water with a small amount of mild soap or a pH-neutral stone cleaner. Wipe with a soft cloth, rinse if needed and dry the surface to avoid residue. Blot spills instead of spreading them.'], bullets: ['Avoid acidic cleaners, vinegar and lemon-based products', 'Avoid abrasive powders and scouring pads', 'Never use products containing hydrofluoric acid', 'Use coasters, trivets and cutting boards'] },
      { heading: 'What sealing really does', paragraphs: ['Penetrating products are better understood as repellents: they can improve resistance to moisture and oil, but they do not create a stain-proof surface. Some granite needs little additional treatment; other slabs or finishes may benefit. Follow the treatment manufacturer and fabricator guidance.'] },
      { heading: 'Backlit and textured installations', paragraphs: ['Backlit panels require extra attention to the substrate, adhesive color, moisture and lighting access. Honed or leathered finishes may show oils and handling differently from polished stone. Test the selected finish on the actual material before production.'] },
      { heading: 'When to call a stone professional', paragraphs: ['Deep stains, cracks, loose seams, darkened edges, failed adhesives or finish damage should be evaluated by a qualified stone professional. Avoid experimenting with acids, bleach mixtures, flame tools or aggressive polishing compounds.'] },
    ],
    faqs: [
      { q: 'How often should Patagonia Granite be sealed?', a: 'There is no universal schedule. Test and treatment depend on the slab, finish, existing resin and product used. Follow the fabricator and sealer manufacturer.' },
      { q: 'Can I place a hot pan directly on it?', a: 'Natural granite is heat resistant, but trivets are still recommended to reduce localized thermal shock and protect treatments.' },
      { q: 'Can vinegar be used for cleaning?', a: 'Use a neutral stone cleaner instead. Acidic products can affect sensitive minerals, treatments and adjacent materials.' },
    ]
  },
{
  "slug": "patagonia-granite-waterfall-return-layout",
  "title": "How to Plan a Patagonia Granite Waterfall Return",
  "description": "Compare the island top and waterfall side on one numbered Patagonia Granite slab photo, then request a coordinated cut layout and fabrication quote.",
  "date": "2026-12-19",
  "readTime": "3 min",
  "image": "/assets/images/products/patagonia-granite/patagonia-granite-slab-01-full.webp",
  "slabLink": {"href": "/slabs/patagonia-granite-slab-01/", "label": "Review the PAT-01 slab face and request current lot details"},
  "intro": "A waterfall island makes the stone visible on both the horizontal top and the vertical end. The two pieces may come from different areas of a slab, so the layout should be approved as one composition rather than as separate cuts.",
  "sections": [
    {"heading":"Draw the finished island before choosing the crop","paragraphs":["Send the cabinet plan with the finished island length, depth and height. Mark the waterfall side, seating overhang, appliance openings and the direction from which people first see the island. Identify every exposed edge and show whether the waterfall reaches the floor or stops above a plinth."]},
    {"heading":"Compare the top-to-side transition on the actual slab","paragraphs":["Ask the supplier to place both the top outline and the waterfall outline on the same straight-on photograph of the numbered slab. Mark the intended corner and show the direction of the mineral movement on each piece. Compare a layout that carries a prominent crystal toward the corner with one that keeps the top quieter. Do not assume a visually continuous match until the fabricator confirms the cut positions and available material."]},
    {"heading":"Confirm the joint and support details","paragraphs":["Have the fabricator specify the corner joint, finished edge profile, substrate or support requirements and any reinforcement needed for the proposed construction. Confirm the details with the cabinetmaker and installer before cutting. If the waterfall is mitered or built up, show the finished dimensions separately from the nominal slab thickness."]},
    {"heading":"Request a quote against one approved drawing","paragraphs":["Send the island plan, elevation, numbered slab reference, preferred finish, thickness, quantity and destination through the project inquiry page. Ask the supplier to identify the slab pieces on the layout and separate stone, fabrication, packing and freight in the quotation. Request a revised drawing if the selected slab cannot provide the approved composition."]}
  ],
  "comparison": {"title":"Waterfall island quote checklist","headers":["Item","Information to confirm","Why it matters"],"rows":[["Slab identity","Numbered full-face photo and dimensions","Connects the quote to a specific slab"],["Piece layout","Top and waterfall outlines on one image","Shows the intended visual transition"],["Edge and joint","Finished profile and corner detail","Defines visible fabrication work"],["Support","Cabinet and reinforcement drawing","Allows the workshop to review construction"],["Delivery scope","Packing and destination details","Makes supplier quotations comparable"]]},
  "faqs": [{"q":"Can the top and waterfall come from different slabs?","a":"They can be separate pieces, but the visual relationship must be reviewed on the actual selected slab or slabs. Ask the fabricator to identify each piece and approve the layout before production."},{"q":"Does a waterfall edge always need a miter?","a":"Not necessarily. The suitable joint depends on the design, thickness, support and fabricator's method. Show the intended corner and ask the workshop to specify the construction."}]
}
];
