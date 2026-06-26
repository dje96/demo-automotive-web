
# Implementation instructions

_A guide on how to implement tracking for the generated Event Specifications._

**Table of contents:**
- [Reserve Build](#reserve-build)
- [Select Interior](#select-interior)
- [View Configurator](#view-configurator)
- [Remove Package](#remove-package)
- [Select Wheels](#select-wheels)
- [Enter Personal Details](#enter-personal-details)
- [Finish Booking](#finish-booking)
- [Select Trim](#select-trim)
- [Add Package](#add-package)
- [Select Color](#select-color)
- [Select Date & Time](#select-date-time)
- [Select Location](#select-location)
- [Select Vehicle](#select-vehicle)


## [Reserve Build](https://console.snowplowanalytics.com/b12539df-a711-42bd-bdfa-175308c55fd5/data-products/a242ce9a-2602-47b9-9533-85119a2f97d4/event-specifications/16e883b0-98ea-43af-b42e-b8776e49bc53)

|       |  |
| ----------- | ----------- |  
| **Id** | 16e883b0-98ea-43af-b42e-b8776e49bc53 |
| **Version** | 0 |
| **Data Product Id** | a242ce9a-2602-47b9-9533-85119a2f97d4 | 
| **Source Application/s** | Nomad Web |
| **Event Data Structure** | build_step/1-0-0 |
| **Entity Data Structures** | vehicle/1-0-0, vehicle_configuration/1-0-0 |
| **Code** | [Link](./snowplow.ts#L852) |
| **Data Product Domain** | Product |

### Implementation Instructions for build_step event properties

#### Property Rules
|    Name   | Required  | Description |  Exact value(s) expected |
| ----------- | ----------- |  ----------- |  ----------- |  
action | ✅ | - | `reserve`


#### Entity Cardinality Rules
|    Name   | Required  | Number of entities  |
| ----------- | ----------- |  ----------- |
vehicle | ✅ | Exactly `1`
vehicle_configuration | ✅ | Exactly `1`




## [Select Interior](https://console.snowplowanalytics.com/b12539df-a711-42bd-bdfa-175308c55fd5/data-products/a242ce9a-2602-47b9-9533-85119a2f97d4/event-specifications/419741a4-451a-4527-84cb-677ac1f144c2)

|       |  |
| ----------- | ----------- |  
| **Id** | 419741a4-451a-4527-84cb-677ac1f144c2 |
| **Version** | 0 |
| **Data Product Id** | a242ce9a-2602-47b9-9533-85119a2f97d4 | 
| **Source Application/s** | Nomad Web |
| **Event Data Structure** | build_step/1-0-0 |
| **Entity Data Structures** | vehicle/1-0-0, vehicle_configuration/1-0-0 |
| **Code** | [Link](./snowplow.ts#L877) |
| **Data Product Domain** | Product |

### Implementation Instructions for build_step event properties

#### Property Rules
|    Name   | Required  | Description |  Exact value(s) expected |
| ----------- | ----------- |  ----------- |  ----------- |  
field | ❌ | - | `interior`
value | ❌ | - | -
action | ✅ | - | `selection`


#### Entity Cardinality Rules
|    Name   | Required  | Number of entities  |
| ----------- | ----------- |  ----------- |
vehicle | ✅ | Exactly `1`
vehicle_configuration | ✅ | Exactly `1`




## [View Configurator](https://console.snowplowanalytics.com/b12539df-a711-42bd-bdfa-175308c55fd5/data-products/a242ce9a-2602-47b9-9533-85119a2f97d4/event-specifications/41ae3b9c-678c-4df0-8b79-4cd7c1a1015e)

|       |  |
| ----------- | ----------- |  
| **Id** | 41ae3b9c-678c-4df0-8b79-4cd7c1a1015e |
| **Version** | 0 |
| **Data Product Id** | a242ce9a-2602-47b9-9533-85119a2f97d4 | 
| **Source Application/s** | Nomad Web |
| **Event Data Structure** | page_view/1-0-0 |
| **Entity Data Structures** | vehicle/1-0-0, vehicle_configuration/1-0-0 |
| **Code** | N/A |
| **Data Product Domain** | Product |



#### Entity Cardinality Rules
|    Name   | Required  | Number of entities  |
| ----------- | ----------- |  ----------- |
vehicle | ✅ | Exactly `1`
vehicle_configuration | ✅ | Exactly `1`




## [Remove Package](https://console.snowplowanalytics.com/b12539df-a711-42bd-bdfa-175308c55fd5/data-products/a242ce9a-2602-47b9-9533-85119a2f97d4/event-specifications/5aba4eaa-d06c-458e-aa11-eeac4eea375b)

|       |  |
| ----------- | ----------- |  
| **Id** | 5aba4eaa-d06c-458e-aa11-eeac4eea375b |
| **Version** | 0 |
| **Data Product Id** | a242ce9a-2602-47b9-9533-85119a2f97d4 | 
| **Source Application/s** | Nomad Web |
| **Event Data Structure** | build_step/1-0-0 |
| **Entity Data Structures** | vehicle/1-0-0, vehicle_configuration/1-0-0 |
| **Code** | [Link](./snowplow.ts#L902) |
| **Data Product Domain** | Product |

### Implementation Instructions for build_step event properties

#### Property Rules
|    Name   | Required  | Description |  Exact value(s) expected |
| ----------- | ----------- |  ----------- |  ----------- |  
field | ❌ | - | `package`
value | ❌ | - | -
action | ✅ | - | `deselect`


#### Entity Cardinality Rules
|    Name   | Required  | Number of entities  |
| ----------- | ----------- |  ----------- |
vehicle | ✅ | Exactly `1`
vehicle_configuration | ✅ | Exactly `1`




## [Select Wheels](https://console.snowplowanalytics.com/b12539df-a711-42bd-bdfa-175308c55fd5/data-products/a242ce9a-2602-47b9-9533-85119a2f97d4/event-specifications/6f46de93-fcc7-4c1c-a28c-06d13bf47fff)

|       |  |
| ----------- | ----------- |  
| **Id** | 6f46de93-fcc7-4c1c-a28c-06d13bf47fff |
| **Version** | 0 |
| **Data Product Id** | a242ce9a-2602-47b9-9533-85119a2f97d4 | 
| **Source Application/s** | Nomad Web |
| **Event Data Structure** | build_step/1-0-0 |
| **Entity Data Structures** | vehicle/1-0-0, vehicle_configuration/1-0-0 |
| **Code** | [Link](./snowplow.ts#L927) |
| **Data Product Domain** | Product |

### Implementation Instructions for build_step event properties

#### Property Rules
|    Name   | Required  | Description |  Exact value(s) expected |
| ----------- | ----------- |  ----------- |  ----------- |  
field | ❌ | - | `wheels`
value | ❌ | - | -
action | ✅ | - | `selection`


#### Entity Cardinality Rules
|    Name   | Required  | Number of entities  |
| ----------- | ----------- |  ----------- |
vehicle | ✅ | Exactly `1`
vehicle_configuration | ✅ | Exactly `1`




## [Enter Personal Details](https://console.snowplowanalytics.com/b12539df-a711-42bd-bdfa-175308c55fd5/data-products/a49683e0-f68e-4d80-bb0d-4cec54d934f8/event-specifications/6fde6c7c-c57b-4642-9d3c-4f10023efde2)

|       |  |
| ----------- | ----------- |  
| **Id** | 6fde6c7c-c57b-4642-9d3c-4f10023efde2 |
| **Version** | 0 |
| **Data Product Id** | a49683e0-f68e-4d80-bb0d-4cec54d934f8 | 
| **Source Application/s** | Nomad Web |
| **Event Data Structure** | demo_drive_flow/1-0-0 |
| **Entity Data Structures** | test_drive_booking/1-0-0, vehicle/1-0-0 |
| **Code** | [Link](./snowplow.ts#L952) |
| **Data Product Domain** | Marketing |

### Implementation Instructions for demo_drive_flow event properties

#### Property Rules
|    Name   | Required  | Description |  Exact value(s) expected |
| ----------- | ----------- |  ----------- |  ----------- |  
step | ✅ | - | `personal_details`
action | ✅ | - | `view` or `continue` or `back`


#### Entity Cardinality Rules
|    Name   | Required  | Number of entities  |
| ----------- | ----------- |  ----------- |
test_drive_booking | ✅ | Exactly `1`
vehicle | ✅ | Exactly `1`




## [Finish Booking](https://console.snowplowanalytics.com/b12539df-a711-42bd-bdfa-175308c55fd5/data-products/a49683e0-f68e-4d80-bb0d-4cec54d934f8/event-specifications/77383fab-d6ec-49a0-9103-effefcd26d56)

|       |  |
| ----------- | ----------- |  
| **Id** | 77383fab-d6ec-49a0-9103-effefcd26d56 |
| **Version** | 0 |
| **Data Product Id** | a49683e0-f68e-4d80-bb0d-4cec54d934f8 | 
| **Source Application/s** | Nomad Web |
| **Event Data Structure** | demo_drive_flow/1-0-0 |
| **Entity Data Structures** | dealer_location/1-0-0, test_drive_booking/1-0-0, vehicle/1-0-0 |
| **Code** | [Link](./snowplow.ts#L977) |
| **Data Product Domain** | Marketing |

### Implementation Instructions for demo_drive_flow event properties

#### Property Rules
|    Name   | Required  | Description |  Exact value(s) expected |
| ----------- | ----------- |  ----------- |  ----------- |  
step | ✅ | - | `finish`
action | ✅ | - | `view` or `finish`


#### Entity Cardinality Rules
|    Name   | Required  | Number of entities  |
| ----------- | ----------- |  ----------- |
test_drive_booking | ✅ | Exactly `1`
vehicle | ✅ | Exactly `1`
dealer_location | ✅ | Exactly `1`




## [Select Trim](https://console.snowplowanalytics.com/b12539df-a711-42bd-bdfa-175308c55fd5/data-products/a242ce9a-2602-47b9-9533-85119a2f97d4/event-specifications/80e2a3a3-b417-4558-84b9-49482e4b23d4)

|       |  |
| ----------- | ----------- |  
| **Id** | 80e2a3a3-b417-4558-84b9-49482e4b23d4 |
| **Version** | 0 |
| **Data Product Id** | a242ce9a-2602-47b9-9533-85119a2f97d4 | 
| **Source Application/s** | Nomad Web |
| **Event Data Structure** | build_step/1-0-0 |
| **Entity Data Structures** | vehicle/1-0-0, vehicle_configuration/1-0-0 |
| **Code** | [Link](./snowplow.ts#L1002) |
| **Data Product Domain** | Product |

### Implementation Instructions for build_step event properties

#### Property Rules
|    Name   | Required  | Description |  Exact value(s) expected |
| ----------- | ----------- |  ----------- |  ----------- |  
field | ❌ | - | `trim`
value | ❌ | - | -
action | ✅ | - | `selection`


#### Entity Cardinality Rules
|    Name   | Required  | Number of entities  |
| ----------- | ----------- |  ----------- |
vehicle | ✅ | Exactly `1`
vehicle_configuration | ✅ | Exactly `1`




## [Add Package](https://console.snowplowanalytics.com/b12539df-a711-42bd-bdfa-175308c55fd5/data-products/a242ce9a-2602-47b9-9533-85119a2f97d4/event-specifications/87737366-9a1a-4845-b3e9-e9fdd02aea7c)

|       |  |
| ----------- | ----------- |  
| **Id** | 87737366-9a1a-4845-b3e9-e9fdd02aea7c |
| **Version** | 0 |
| **Data Product Id** | a242ce9a-2602-47b9-9533-85119a2f97d4 | 
| **Source Application/s** | Nomad Web |
| **Event Data Structure** | build_step/1-0-0 |
| **Entity Data Structures** | vehicle/1-0-0, vehicle_configuration/1-0-0 |
| **Code** | [Link](./snowplow.ts#L1027) |
| **Data Product Domain** | Product |

### Implementation Instructions for build_step event properties

#### Property Rules
|    Name   | Required  | Description |  Exact value(s) expected |
| ----------- | ----------- |  ----------- |  ----------- |  
field | ❌ | - | `package`
value | ❌ | - | -
action | ✅ | - | `selection`


#### Entity Cardinality Rules
|    Name   | Required  | Number of entities  |
| ----------- | ----------- |  ----------- |
vehicle | ✅ | Exactly `1`
vehicle_configuration | ✅ | Exactly `1`




## [Select Color](https://console.snowplowanalytics.com/b12539df-a711-42bd-bdfa-175308c55fd5/data-products/a242ce9a-2602-47b9-9533-85119a2f97d4/event-specifications/c35d76ea-fcc6-4ad7-9b74-a0f488b3a34e)

|       |  |
| ----------- | ----------- |  
| **Id** | c35d76ea-fcc6-4ad7-9b74-a0f488b3a34e |
| **Version** | 0 |
| **Data Product Id** | a242ce9a-2602-47b9-9533-85119a2f97d4 | 
| **Source Application/s** | Nomad Web |
| **Event Data Structure** | build_step/1-0-0 |
| **Entity Data Structures** | vehicle/1-0-0, vehicle_configuration/1-0-0 |
| **Code** | [Link](./snowplow.ts#L1052) |
| **Data Product Domain** | Product |

### Implementation Instructions for build_step event properties

#### Property Rules
|    Name   | Required  | Description |  Exact value(s) expected |
| ----------- | ----------- |  ----------- |  ----------- |  
field | ❌ | - | `color`
value | ❌ | - | -
action | ✅ | - | `selection`


#### Entity Cardinality Rules
|    Name   | Required  | Number of entities  |
| ----------- | ----------- |  ----------- |
vehicle | ✅ | Exactly `1`
vehicle_configuration | ✅ | Exactly `1`




## [Select Date & Time](https://console.snowplowanalytics.com/b12539df-a711-42bd-bdfa-175308c55fd5/data-products/a49683e0-f68e-4d80-bb0d-4cec54d934f8/event-specifications/f5347a5b-bc89-4c1d-b3e5-27381673b3de)

|       |  |
| ----------- | ----------- |  
| **Id** | f5347a5b-bc89-4c1d-b3e5-27381673b3de |
| **Version** | 0 |
| **Data Product Id** | a49683e0-f68e-4d80-bb0d-4cec54d934f8 | 
| **Source Application/s** | Nomad Web |
| **Event Data Structure** | demo_drive_flow/1-0-0 |
| **Entity Data Structures** | dealer_location/1-0-0, test_drive_booking/1-0-0, vehicle/1-0-0 |
| **Code** | [Link](./snowplow.ts#L1077) |
| **Data Product Domain** | Marketing |

### Implementation Instructions for demo_drive_flow event properties

#### Property Rules
|    Name   | Required  | Description |  Exact value(s) expected |
| ----------- | ----------- |  ----------- |  ----------- |  
step | ✅ | - | `date_time`
field | ❌ | - | `date` or `time`
value | ❌ | - | -
action | ✅ | - | `view` or `selection` or `continue` or `back`


#### Entity Cardinality Rules
|    Name   | Required  | Number of entities  |
| ----------- | ----------- |  ----------- |
test_drive_booking | ✅ | Exactly `1`
vehicle | ✅ | Exactly `1`
dealer_location | ✅ | Exactly `1`




## [Select Location](https://console.snowplowanalytics.com/b12539df-a711-42bd-bdfa-175308c55fd5/data-products/a49683e0-f68e-4d80-bb0d-4cec54d934f8/event-specifications/f61022df-3eea-4ed4-92dd-e48a911d68bc)

|       |  |
| ----------- | ----------- |  
| **Id** | f61022df-3eea-4ed4-92dd-e48a911d68bc |
| **Version** | 0 |
| **Data Product Id** | a49683e0-f68e-4d80-bb0d-4cec54d934f8 | 
| **Source Application/s** | Nomad Web |
| **Event Data Structure** | demo_drive_flow/1-0-0 |
| **Entity Data Structures** | dealer_location/1-0-0, test_drive_booking/1-0-0, vehicle/1-0-0 |
| **Code** | [Link](./snowplow.ts#L1102) |
| **Data Product Domain** | Marketing |

### Implementation Instructions for demo_drive_flow event properties

#### Property Rules
|    Name   | Required  | Description |  Exact value(s) expected |
| ----------- | ----------- |  ----------- |  ----------- |  
step | ✅ | - | `location`
field | ❌ | - | `location`
value | ❌ | - | -
action | ✅ | - | `view` or `selection` or `continue` or `back`


#### Entity Cardinality Rules
|    Name   | Required  | Number of entities  |
| ----------- | ----------- |  ----------- |
test_drive_booking | ✅ | Exactly `1`
vehicle | ✅ | Exactly `1`
dealer_location | ❌ | Between `0` and `1`




## [Select Vehicle](https://console.snowplowanalytics.com/b12539df-a711-42bd-bdfa-175308c55fd5/data-products/a49683e0-f68e-4d80-bb0d-4cec54d934f8/event-specifications/fcffff6d-6436-4ca0-b2d1-e54eea6fbbba)

|       |  |
| ----------- | ----------- |  
| **Id** | fcffff6d-6436-4ca0-b2d1-e54eea6fbbba |
| **Version** | 0 |
| **Data Product Id** | a49683e0-f68e-4d80-bb0d-4cec54d934f8 | 
| **Source Application/s** | Nomad Web |
| **Event Data Structure** | demo_drive_flow/1-0-0 |
| **Entity Data Structures** | test_drive_booking/1-0-0, vehicle/1-0-0 |
| **Code** | [Link](./snowplow.ts#L1127) |
| **Data Product Domain** | Marketing |

### Implementation Instructions for demo_drive_flow event properties

#### Property Rules
|    Name   | Required  | Description |  Exact value(s) expected |
| ----------- | ----------- |  ----------- |  ----------- |  
step | ✅ | - | `vehicle`
field | ❌ | - | `vehicle`
value | ❌ | - | -
action | ✅ | - | `view` or `selection` or `continue`


#### Entity Cardinality Rules
|    Name   | Required  | Number of entities  |
| ----------- | ----------- |  ----------- |
test_drive_booking | ✅ | Exactly `1`
vehicle | ❌ | Between `0` and `1`



