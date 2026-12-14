window.flightMoves.en = [
{
 name:"Aileron roll", hint:"Watch the wings turn a full circle while the centre of the plane travels almost straight ahead.",
 tag:"Attitude", use:"Set up a turn", scenario:"Want to turn towards something off to one side? Bank that way first. A full roll takes you straight back to your original attitude with very little sideways movement.", compare:"See barrel roll",
 real:"Banking tilts the lift vector. A full roll on its own leaves you facing the same way.", limits:"You need roll authority and room to lose some height. The vertical component of lift changes as the wings turn over.",
 game:"Practise stopping at a chosen bank angle. Try a quarter roll and then a half roll.", controls:"Use Expert controls. Move the stick sideways without adding much pitch, or the path will curve.",
 trade:"The useful part is how quickly you can change bank. Rolling all the way round barely shifts your position.", tip:"Watch the fuselage from behind. The tips circle while the centre stays almost still.",
 steps:["Fly level and watch the wingtips","Move the left stick right","Keep holding right through inverted flight","Centre the stick with the wings level"],
 effects:["Pick a reference point on the fuselage.","Set the direction of the next turn.","This shows a full roll. Stop sooner to bank.","Notice how little the path changed."]
},
{
 name:"Inverted flight", hint:"The canopy moves underneath the plane, but the nose still points forwards.",
 tag:"Transition", use:"Link two moves", scenario:"Want to turn back and descend? Rolling inverted sets up a Split-S. Staying upside down alone won’t change where you’re going.", compare:"Try a Split-S",
 real:"Flying upside down links other manoeuvres and helps pilots practise orientation. It does not reverse the heading.",limits:"Sustained inverted flight depends on negative G limits, fuel delivery and lubrication.",
 game:"Get used to what pitch does when the horizon is upside down before trying a descending half-loop.", controls:"In Expert mode, centre the stick after half a roll. Watch your altitude. When inverted, {up} to turn towards the ground.",
 trade:"Being upside down lets you enter another manoeuvre. On its own it gives you no extra height or speed.",tip:"Pause upside down, then compare what happens in move 06 when you {up}.",
 steps:["Fly level","Roll halfway to the right","Centre the stick and watch your altitude","Roll another half-turn","Resume upright flight"],
 effects:["Locate the canopy.","Turn the canopy towards the ground.","This is where a Split-S would start to curve down.","Here we just roll back upright.","The heading is unchanged."]
},
{
 name:"Knife-edge",hint:"One wing points up and the other down. The plane travels on its side.",
 tag:"Aerobatics",use:"Set up a turn",scenario:"For a sharp change of heading, roll onto your side first. Pitching up in that attitude turns the plane sideways. Just holding the bank won’t do that by itself.",compare:"Try a high-G turn",
 real:"A brief steep bank is a transition. Sustained knife-edge flight mainly demonstrates sideways control in aerobatics.",limits:"With the wings vertical, most wing lift points sideways. The fuselage needs to generate enough side force to support the aircraft.",
 game:"Practise stopping the roll at 90°. Notice how the heading changes when you {up} at that angle.",controls:"In Expert mode, centre the stick at about 90°. Make small yaw corrections if needed. You may still lose height.",
 trade:"Bank angle sets the direction of the next turn. Staying on your side adds drag and workload.",tip:"Compare move 10. In a slide, the two arrows point in different directions.",
 steps:["Fly level","Roll a quarter-turn right","Centre the stick with the wings vertical","Roll back to the left","Fly level again"],
 effects:["Check the starting wing position.","Bring the wings upright.","Pitch would now change your heading.","Here we just return to level flight.","The heading stays much the same."]
},
{
 name:"Barrel roll",hint:"The whole plane traces a corkscrew. Compare it with an aileron roll from behind.",
 tag:"Combined motion",use:"Shift your path",scenario:"To move off a straight line while still going forwards, a barrel roll adds height and sideways travel. Whether you clear anything depends on your position.",compare:"See aileron roll",
 real:"The plane rolls and pitches around an imaginary line. It covers more distance than it would in straight flight.",limits:"It needs speed and room above and to the sides. Mismatched pitch and roll can leave it at a different height.",
 game:"Change position while keeping roughly the same overall heading. A plain aileron roll won’t do that.",controls:"In Expert mode, gently {up}, then add roll. Watch the trails and adjust the pitch input for your aircraft.",
 trade:"Moving off the original line takes more distance and space.",tip:"Compare move 01 from behind. This time the centre of the plane circles too.",
 steps:["Picture a cylinder ahead","Gently {up} to climb","Roll right and {up}","Keep rolling right and {up} over the top","Ease off the roll and {up} to level out","Return near the starting height"],
 effects:["Mark the original flight line.","Move above that line.","Move sideways as you advance.","Pass the top and start down the other side.","Reduce the height difference.","You’re still heading forwards."]
},
{
 name:"Immelmann",hint:"Climb through half a loop, then roll upright. You finish higher than you started.",
 tag:"Climbing reversal",use:"Turn back and climb",scenario:"Just passed another plane head-on? If you have speed to spare and want to follow it higher, reverse direction through a climbing half-loop.",compare:"Compare Split-S",
 real:"The modern aerobatic Immelmann exchanges speed for height while reversing direction.",limits:"The climb costs speed. The plane still needs control authority at the top and plenty of space overhead.",
 game:"Turn back and gain height together. Starting too slowly can leave you stalled before the top.",controls:"In Expert mode, build speed first. Wait until the horizon is upside down and your heading has reversed before rolling.",
 trade:"You leave the turn higher but usually slower.",tip:"If you stall early, regain speed before trying again. Check that you exit upright on the opposite heading.",
 steps:["Keep up speed and check the space above","{up} through half a loop","At the top, roll halfway right","Fly out upright on the opposite heading"],
 effects:["Carry enough speed into the climb.","Gain height as you turn back.","You’re already facing back. The roll just puts you upright.","You’re now higher, heading back the way you came."]
},
{
 name:"Split-S",hint:"Roll inverted before the descending half-loop. You finish lower.",
 tag:"Descending reversal",use:"Turn back and descend",scenario:"The other plane has passed you and is lower. With plenty of space below, a Split-S turns you back as you gain speed. Avoid it near the ground.",compare:"Compare Immelmann",
 real:"This reversal trades height for speed, the opposite of an Immelmann.",limits:"The descent builds speed and can increase the load and space required to level out.",
 game:"Turn back and descend at the same time. Low ground clearance or a valley can leave you no space to finish.",controls:"In Expert mode, check your height and the terrain. Finish the half-roll before you {up}. Allow more room at high speed.",
 trade:"You gain speed at the cost of altitude. Terrain often matters more than roll rate.",tip:"Practise high up in open space. If you’re still diving at the end, check whether you centred the stick too early.",
 steps:["Check the space below","Roll right until inverted","Stop rolling and {up}","With the nose down, keep the stick there until level","Fly out lower on the opposite heading"],
 effects:["Leave room to finish the lower half of the loop.","Turn the canopy towards the ground.","Descend and start reversing direction.","Finish the turn instead of continuing to dive.","You’re now lower and heading back."]
},
{
 name:"High-G turn",hint:"From above, the path forms a semicircle. Watch the bank change before the nose turns.",
 tag:"Heading change",use:"Follow or evade",scenario:"Use a short burst to follow a tighter turn or move away from your old flight line. You needn’t complete a full 180°.",compare:"Compare Immelmann",
 real:"Greater load can bend the path faster, at the cost of drag and physical strain.",limits:"Speed, available lift, structural limits and human tolerance all matter. At low speed the wing may reach its stall angle first.",
 game:"Tighten a turn briefly when normal steering is too slow. Holding it can bleed speed. The effect varies by aircraft.",controls:"This shows Expert mode with both triggers. Start turning before pressing both. Watch the speed drop.",
 trade:"A quicker heading change leaves less speed for the next one.",tip:"Try both types of turn in the same plane. Compare your speed at the exit as well as the time taken.",
 steps:["Maintain speed","Bank right","{up} and hold both triggers","Release the brake and keep pitching","Roll left to level out and accelerate","Fly level"],
 effects:["Keep a reserve of speed.","Choose which way to turn.","Tighten the turn.","Stop as soon as you have the heading you want.","End the turn and regain speed.","This example shows a half-circle."]
},
{
 name:"Cobra",hint:"The nose swings up while the plane keeps sliding forwards. Watch it settle back down.",
 tag:"High angle of attack",use:"Shake off a pursuer",scenario:"If another plane is close behind and closing fast, slowing sharply may let it fly past. If it’s still far back, you’ll just lose speed.",compare:"Compare Kulbit",
 real:"The nose briefly points away from the direction of travel. Drag rises sharply, but the plane does not reverse course.",limits:"The aircraft must remain controllable or recover at a very high angle of attack. This varies with its design.",
 game:"Raise the nose and slow briefly, then continue forwards. It takes time to get back up to speed.",controls:"{psm} Once the nose rises, accelerate and {down}.",
 trade:"Slowing can change the order of two planes. It doesn’t stop the aircraft in mid-air.",tip:"Watch the gap between the planes. Bring the nose back down before the rotation turns into a Kulbit.",
 steps:["Slow below 500 km/h","Release both triggers and centre the left stick","Press both triggers together","{up} and watch the nose rise","Release the triggers and hold the stick there","Accelerate and {down} to lower the nose","Level out and keep accelerating"],
 effects:["Enter the game’s low-speed range.","Clear the previous input.","Prepare for post-stall motion.","The plane still slides forwards.","The speed loss may let the other plane go past.","Stop the rotation short of a full flip.","Regain speed and check the relative positions."]
},
{
 name:"Kulbit",hint:"It starts like a Cobra. Keep rotating nose over tail for a full turn.",
 tag:"High angle of attack",use:"Briefly face back",scenario:"This slows you down and briefly points the nose backwards. A complete flip leaves you heading forwards. For a reversal, try the Immelmann.",compare:"See a reversal",
 real:"A very tight pitch rotation demonstrates low-speed nose control. A full rotation costs speed and leaves the heading nearly unchanged.",limits:"It requires unusual high-angle control. Some designs rely on thrust vectoring and flight-control assistance. A normal loop is much larger.",
 game:"Practise changing nose direction with little forward travel. You’ll be slow at the exit.",controls:"{psm} As the nose rises, accelerate again and keep pitching up.",
 trade:"The nose faces back briefly, but momentum carries the plane on. A complete flip is not a reversal.",tip:"Keep the pitch input through inverted flight. Check the green arrow at the end, then compare moves 05 and 06.",
 steps:["Slow below 500 km/h","Release both triggers and centre the left stick","Press both triggers together","{up} and watch the nose rise","Release the triggers and hold the stick there","Accelerate again and keep pitching up","Hold the stick through inverted flight","Centre the stick when level and accelerate"],
 effects:["Enter the low-speed range.","Clear the previous input.","Prepare for post-stall motion.","Start a rapid pitch change.","Forward speed falls.","Rotate beyond vertical.","The nose briefly points back.","You leave on the original heading."]
},
{
 name:"Knife-edge slide",hint:"Look down from above. The nose turns sideways while the plane keeps sliding along its old path.",
 tag:"Attitude and path",use:"Point sideways",scenario:"When a plane crosses to one side, practise pointing the nose that way. You’ll still slide forwards until the path changes too.",compare:"See high-G turn",
 real:"Sideslip creates drag and lateral loads. Real aircraft cannot necessarily sustain the long slides seen in games.",limits:"Directional stability and control at large sideslip angles depend on the design. A knife-edge attitude alone is different.",
 game:"Use the sliding phase of a PSM to see how the nose can move before the path changes.",controls:"With full PSM support, bank below 500 km/h, centre the stick, press both triggers, then {up}. This player variation has no fixed angle or duration.",
 trade:"A change in nose direction need not change the flight path. Large sideslip costs speed.",tip:"In top view, compare how far the nose and the trail actually turn.",
 steps:["Slow down before banking","Roll right onto your side","Centre the stick with wings vertical","Press both triggers","On your side, {up}","Watch the arrows separate","Bring the nose back in line","Roll upright and accelerate","Fly level"],
 effects:["Reach low speed.","Turn the pitch axis sideways.","Prepare the next input.","Try to start a PSM.","Swing the nose sideways.","The path lags behind.","Reduce the angle.","Recover speed.","Set up for the next turn."]
},
{
 name:"Bell",hint:"The nose rises vertically and falls off to the side. Look down from above to see the exit direction.",
 tag:"Aerobatics",use:"Exit on a new heading",scenario:"Compare the exit with the Cobra. In this player variation the nose falls away to one side and the plane flies out on a different heading.",compare:"See Cobra",
 real:"This illustrates the variation players call a Bell. It differs from a competition tailslide.",limits:"It requires low-speed control and recovery space. Conventional control surfaces lose effectiveness at very low speed.",
 game:"Watch the exit direction. After the sideways swing, the plane leaves on a new heading.",controls:"Start a low-speed PSM with a compatible plane, then add yaw near vertical. Later inputs are illustrative. Exact timing by model is unverified.",
 trade:"This mainly demonstrates low-speed control. Recovering from near vertical takes space.",tip:"Watch the pitch from the side and the exit from above. A nose-up attitude alone doesn’t complete the move.",
 steps:["Slow below 500 km/h","Release both triggers and centre the stick","Press both triggers","{up} and watch the nose rise","Release both triggers and maintain pitch","Watch the nose swing near vertical","The nose falls to one side","Leave on the new heading"],
 effects:["Enter the speed range.","Clear previous input.","Prepare a PSM.","Point the nose upwards.","Approach vertical.","The exit direction starts to change.","Compare the nose and the path.","You’re now on a different heading."]
},
{
 name:"Chained PSM",hint:"Watch the brief return to level between two pitches. Compare it with a single full flip.",
 tag:"Game variation",use:"Link two PSMs",scenario:"Practise repeated pitch changes. Each one costs speed. For routine turns, normal steering or a short high-G turn is simpler.",compare:"See high-G turn",
 real:"Chaining describes a game input sequence. Real aircraft have no reset button for lost speed or control margin.",limits:"Another pitch change depends on the remaining speed, height and flight-control limits. This animation does not imply unlimited repetition.",
 game:"Learn to exit one PSM and start another. Two short rotations illustrate the rhythm. Other variations may not return all the way to level.",controls:"Learn one PSM first. Check aircraft support, speed and stick centring before each attempt. There is no confirmed universal delay.",
 trade:"Repeated speed loss changes how much control is left. The game sequence has no direct real-world equivalent.",tip:"If the second input fails, practise each move separately and check speed and stick position.",
 steps:["Slow to the PSM range","Centre the stick","Press both triggers","First pitch change · {up}","{down} to finish the first","Centre and check speed","Press both triggers again","Second pitch change · {up}","{down} to lower the nose","Level out and accelerate"],
 effects:["Set up the first move.","Clear input.","Start the sequence.","The nose leaves the path.","End the first rotation.","Make sure you can repeat it.","Begin the second move.","Point the nose away again.","Finish the sequence.","Recover speed."]
},
{
 name:"Falling leaf",hint:"The wings drop alternately while the centre of the plane keeps losing height.",
 tag:"Stall awareness",use:"Recognise a stall",scenario:"Look for rocking wings and a steady descent together. There is no reliable evidence that this is a repeatable evasive or pursuit move in this game.",compare:"See aileron roll",
 real:"This stall-awareness exercise illustrates wing drop and directional control during a stall.",limits:"A sustained stall loses height and can lead to a spin. Actual training requires a suitable aircraft and supervision.",
 game:"Learn to tell sinking from simply rolling left and right. A reliable in-game method has not been confirmed.",controls:"Illustration only. No verified input sequence. Rocking the stick can imitate the appearance without reproducing the stall.",
 trade:"Recognising a loss of control is the point. Continuous height loss makes this unsuitable as a normal turn.",tip:"Compare each wingtip with the horizontal background lines as the aircraft sinks.",
 steps:["The nose is high but the path slopes down","One wing drops","The wings drop alternately as height falls","The rocking fades and the path flattens"],
 effects:["Compare nose position and descent.","Watch the lower wingtip.","The whole plane is sinking too.","Notice when the descent begins to ease."]
}
];
