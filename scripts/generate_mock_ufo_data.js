import { writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const contentDir = join(__dirname, '..', 'src', 'content', 'ufo');

const sightings = [
  {
    title: 'Triangular Craft Hovers Over Phoenix Sky Harbor Airport for 12 Minutes',
    date: '2026-03-14',
    location: 'Phoenix, AZ',
    slug: 'phoenix-triangle-ufo-2026',
    body: `On the night of March 14, 2026, multiple pilots and air traffic controllers at Phoenix Sky Harbor International Airport reported a massive triangular craft hovering silently above the eastern approach corridor. The object, described as roughly the size of a football field, emitted no sound and displayed three pulsating white lights at each corner with a larger red light at its center.

Ground witnesses in the nearby Tempe and Scottsdale areas also reported seeing the object. Several videos captured on smartphones show the craft performing instantaneous ninety-degree turns before ascending vertically at what witnesses described as an impossible speed. The FAA issued a ground stop for 22 minutes as a precaution.

The incident joins the growing list of UAP encounters near critical aviation infrastructure. The Pentagon's All-domain Anomaly Resolution Office acknowledged the incident on March 17 and stated it was under active investigation.`
  },
  {
    title: 'Navy Pilot Squadron Encounters Fleet of Fast-Moving Orbs Off San Diego Coast',
    date: '2026-04-02',
    location: 'San Diego, CA',
    slug: 'navy-orbs-san-diego-2026',
    body: `A squadron of F/A-18 Super Hornets on a routine training mission approximately 80 miles off the coast of San Diego encountered what pilots described as a formation of at least 15 metallic orbs on April 2, 2026. The objects were captured on both infrared and radar systems simultaneously.

According to the after-action report, the orbs descended from an altitude of approximately 80,000 feet to sea level in under two seconds. They then matched the speed and heading of the Navy jets before breaking formation and accelerating away at velocities exceeding any known aircraft.

Several pilots reported that their cockpit instruments flickered momentarily during the closest approach, estimated at under 500 feet. The incident lasted approximately four minutes. The videos were subsequently leaked to the press and have become some of the most analyzed UAP footage of 2026.`
  },
  {
    title: 'Multiple Police Dashcams Record Disc-Shaped Object Over Interstate 15 in Nevada',
    date: '2026-02-21',
    location: 'Las Vegas, NV',
    slug: 'nevada-dashcam-disc-2026',
    body: `In the early hours of February 21, 2026, at least seven Nevada Highway Patrol vehicles and three Clark County Sheriff cruisers recorded a disc-shaped object hovering above Interstate 15 near the California-Nevada border. The object appeared to be metallic with a smooth, seamless surface and measured approximately 40 feet in diameter.

Dashcam footage shows the object descending to roughly 200 feet above the highway before emitting a beam of bluish-white light that illuminated a stretch of desert adjacent to the road. Several truckers also reported engine stalls and electrical failures coinciding with the object's presence.

The object remained visible for approximately eight minutes before accelerating eastward toward the Nevada Test and Training Range. The incident prompted a joint statement from Nellis Air Force Base denying any known military exercises in the area at that time.`
  },
  {
    title: 'Commercial Airline Crew Reports Cylindrical Object at 37,000 Feet Over Denver Airspace',
    date: '2026-05-07',
    location: 'Denver, CO',
    slug: 'denver-cylinder-37000-2026',
    body: `On May 7, 2026, the flight crew of United Airlines Flight 1427, a Boeing 737 MAX en route from Chicago to San Francisco, reported a close encounter with a cylindrical object at cruising altitude over the Denver metropolitan area. The captain described the object as a smooth silver cylinder, approximately 100 feet long, with no visible wings, engines, or control surfaces.

The object crossed the aircraft's flight path at what the crew estimated was a distance of less than 1,000 feet. Air traffic control confirmed no other traffic was in the vicinity at the time, and radar data showed a primary return briefly appearing and disappearing without transponder identification.

The FAA and the National Transportation Safety Board jointly announced an investigation on May 9. This incident has drawn particular attention because it occurred at commercial cruising altitude near one of the nation's busiest air traffic corridors. The flight landed safely in San Francisco without further incident.`
  },
  {
    title: 'Hundreds Witness Luminous Spiral Formation Over Lake Michigan Near Chicago',
    date: '2026-01-17',
    location: 'Chicago, IL',
    slug: 'chicago-spiral-lake-michigan-2026',
    body: `On the evening of January 17, 2026, a luminous spiral formation appeared in the sky over Lake Michigan, visible from Chicago's shoreline and as far north as Milwaukee. Hundreds of residents along the lakefront reported seeing a swirling vortex of blue-white lights that expanded outward in a perfect spiral pattern before dissipating.

Astronomers quickly ruled out the usual explanations of SpaceX launches or rocket fuel dumps, noting the absence of any scheduled launches that evening. The phenomenon lasted for approximately six minutes, long enough for numerous high-quality photographs and videos to be captured.

The event trended on social media for over 24 hours and prompted an official inquiry from Illinois Senator Tammy Duckworth, who requested a classified briefing from the Department of Defense. As of the date of this report, no official explanation has been provided, and the incident remains one of the most documented mass UAP sightings of 2026.`
  },
  {
    title: 'Infrared Satellite Anomalies Detected Above Restricted Airspace Near Wright-Patterson AFB',
    date: '2026-04-28',
    location: 'Dayton, OH',
    slug: 'wright-patterson-infrared-2026',
    body: `On April 28, 2026, multiple infrared Earth-observation satellites operated by private companies detected anomalous heat signatures in restricted airspace above Wright-Patterson Air Force Base in Ohio. The signatures appeared as a cluster of extremely hot points that moved in precise geometric patterns inconsistent with any known aircraft or drone technology.

Amateur satellite trackers were the first to notice the anomalies in publicly available data feeds. The patterns described perfect equilateral triangles and nested hexagons at altitudes estimated between 50,000 and 120,000 feet. The objects appeared to remain stationary for intervals of 30 to 90 seconds before instantly repositioning.

Wright-Patterson AFB, historically linked to UFO research through Project Blue Book and persistent rumors of recovered materials, released a brief statement attributing the readings to equipment calibration exercises. Independent analysts have disputed this explanation, noting the duration and complexity of the patterns observed.`
  },
  {
    title: 'Tanker Crew Films Submerged Object Breaching Surface in Gulf of Mexico',
    date: '2026-02-08',
    location: 'Corpus Christi, TX',
    slug: 'gulf-submerged-object-2026',
    body: `The crew of an oil tanker approximately 120 nautical miles southeast of Corpus Christi, Texas, captured extraordinary footage of a large object breaching the surface of the Gulf of Mexico on February 8, 2026. The object, initially detected as a sonar contact moving at over 100 knots at a depth of 2,000 feet, emerged vertically from the water without creating a splash.

Witnesses described the craft as ovoid in shape, approximately 80 feet in length, with a surface that appeared to shift between matte black and mirror-like reflectiveness. After hovering approximately 50 feet above the water for nearly two minutes, the object accelerated diagonally into the cloud cover without producing any audible sound or visible wake.

The U.S. Coast Guard confirmed receiving multiple reports from vessels in the area but declined to speculate on the nature of the object. The incident has drawn comparisons to the 2019 USS Omaha incidents and has been classified as a transmedium UAP encounter by researchers.`
  }
];

for (const sighting of sightings) {
  const dateObj = new Date(sighting.date);
  const formattedDate = dateObj.toISOString().split('T')[0];

  const frontmatter = [
    '---',
    `title: ${sighting.title}`,
    `date: ${formattedDate}`,
    `location: ${sighting.location}`,
    `reportId: ${sighting.slug}`,
    '---',
    '',
    sighting.body.trim()
  ].join('\n');

  const filePath = join(contentDir, `${sighting.slug}.md`);
  writeFileSync(filePath, frontmatter + '\n', 'utf-8');
  console.log(`Generated: ${sighting.slug}.md`);
}

console.log(`\nTotal: ${sightings.length} UFO sighting articles generated.`);
