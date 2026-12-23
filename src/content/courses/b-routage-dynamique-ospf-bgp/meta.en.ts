import type { CourseMetaText } from '../../types';

export const metaText: CourseMetaText = {
  "title": "Dynamic routing: OSPF, BGP and protecting the routing plane",
  "summary": "Understand how routers learn paths with OSPF and BGP, diagnose an adjacency and protect these exchanges against error and malice.",
  "objectives": [
    "Distinguish link-state and path-vector protocols.",
    "Explain how an OSPF adjacency forms and what areas are for.",
    "Predict the best path from the main BGP attributes.",
    "Protect sessions and filter announced and received routes.",
    "Diagnose a routing failure with an ordered method."
  ],
  "prerequisiteKnowledge": [
    "IPv4 addressing, prefixes and the routing table",
    "Reading a router or FRRouting command"
  ],
  "skills": {
    "ospf-base": "How OSPF works and areas",
    "bgp-base": "BGP sessions and path selection",
    "route-secu": "Protecting and filtering routing",
    "route-diag": "Routing diagnosis"
  }
};
