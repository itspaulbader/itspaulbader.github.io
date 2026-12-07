export type StoryId = 'start' | 'bags' | 'tax' | 'tags';
type Story = {
  label: string; screen: string; demo: string; message: string; steps: number; split: number;
  headings: [string, string]; cues: [number, string][]; reactions: [number, number, string][];
};

export const stories: Record<StoryId, Story> = {
  start: {
    label: 'Starting checkout', screen: 'start', demo: 'start-story', message: 'portfolio:start-scene',
    steps: 24, split: 12,
    headings: ['The member scanner looked like the place to start.', 'The screen shows where to place clothes to start checkout.'],
    cues: [[0,'Scan the clothing tag.'],[5,'Nothing happens. Try again.'],[10,'Still no response.'],[12,'Place clothes in the basket.'],[16,'Clothes go in.'],[19,'Checkout begins.']],
    reactions: [[5,12,'question'],[19,24,'up']]
  },
  bags: {
    label: 'Bag selection', screen: 'bags', demo: 'bag-story', message: 'portfolio:bag-scene',
    steps: 32, split: 20,
    headings: ['Tapping a bag opened its photo instead of selecting it.', 'Tap the bag to add it. Keep checking out.'],
    cues: [[0,'Tap the bag.'],[4,'A photo opens. No bag added.'],[8,'Close the photo.'],[12,'Find and tap the plus.'],[16,'Now the bag is added.'],[20,'Choose a bag.'],[24,'Bag added. Keep checking out.']],
    reactions: [[5,16,'down'],[25,32,'up']]
  },
  tax: {
    label: 'Tax free support', screen: 'tax-free', demo: 'tax-story', message: 'portfolio:detail-scene',
    steps: 40, split: 20,
    headings: ['One tap brought checkout to a halt.', 'Tax free is optional, before payment. No surprise stop at the end.'],
    cues: [[0,'Payment is complete.'],[4,'One more question.'],[8,'Yes stops checkout.'],[14,'Wait for a colleague.'],[20,'Tax free help comes before payment.'],[26,'Open it only if needed.'],[34,'Return to your purchase.']],
    reactions: [[8,20,'down'],[34,40,'up']]
  },
  tags: {
    label: 'Collecting items', screen: 'release', demo: 'tags-story', message: 'portfolio:detail-scene',
    steps: 40, split: 20,
    headings: ['Paid didn’t mean ready to leave.', 'Wait for the tags to deactivate. Then collect your clothes.'],
    cues: [[0,'Paid. De-alarming is still running.'],[4,'Items leave the tray too soon.'],[8,'Checkout stays stuck. Staff must reset it.'],[14,'The customer triggers the exit alarm.'],[20,'Keep items in the tray.'],[26,'Follow the removal progress.'],[34,'Collect your items. Ready to leave.']],
    reactions: [[8,20,'down'],[34,40,'up']]
  }
};
