import { SnowtypeConfig } from "@snowplow/snowtype/types";
const config: SnowtypeConfig = {
  igluCentralSchemas: [],
  dataStructures: [],
  repositories: [],
  eventSpecificationIds: [],
  dataProductIds: ['a49683e0-f68e-4d80-bb0d-4cec54d934f8','a242ce9a-2602-47b9-9533-85119a2f97d4'],
  organizationId: 'b12539df-a711-42bd-bdfa-175308c55fd5',
  tracker: '@snowplow/browser-tracker',
  language: 'typescript',
  outpath: './snowtype'
}

export default config;