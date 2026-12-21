# R152 baseline exact full cover PASS

Runner: `atg-r152-joint-retuned-optical-bridge-q54.mjs`. Target ([.2,.225]), exact directed decimal Q54, binary closed cover. **32,767 visited cells, 16,384 accepted depth-14 leaves**, no deeper leaf or abandoned cell. Minimum tracked successful-cell optical residual >0.00245113. Both algebraic support directions checked for each closest inter-zone pair, including actual detached R150 .1±1.1e−6 retained arcs. Minimum normalized support >0.0000014519, strict x separation >0.00375989, signed slope order >0.00046594. Geometry is a joint reselection, not unchanged older .2/.225 or the separate complete .1 cubic. Pricing proof: [R152f](../research/R152f-joint-retuned-optical-bridge.md).

Exact diagnostic display from the completed run:
```json
{"visits":32767,"leaves":16384,"depthmax":14,"minMargin":0.0024511313319224492,"splits":{"increasing terminal contact x":4097,"correct moved height":8194,"strict final inward":924,"positive final remaining arm":2144,"positive final arm":1024},"fullCover":true}
```
