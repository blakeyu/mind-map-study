// Three Rebuild Map paths. Paths alternate concepts and directed relationships;
// each gap lists only distractors: the correct label comes from the completed path.
import { concepts, links } from './links.js';

function chemistryPath(ids, gaps, relation) {
  const path = [concepts[ids[0]]];
  let edge;
  for (let i = 1; i < ids.length; i++) {
    const id = ids[i];
    edge = links.find(link => link.a === ids[i - 1] && link.b === id);
    path.push(relation ?? edge.relation, concepts[id]);
  }
  return { path, gaps, question: edge.question, explanation: edge.explanation };
}

export const paths = [
  chemistryPath(['kp9', 'kp13'], { 2: [concepts.kp16, concepts.kp36] }),
  chemistryPath(['kp18', 'kp24'], {
    1: [['× solution volume', '乘以溶液体积得到'], ['÷ solute mass', '除以溶质质量得到']]
  }, ['÷ solution volume', '除以溶液体积']),
  chemistryPath(['kp15', 'kp16', 'kp3'], {
    2: [concepts.kp9, concepts.kp21],
    3: [['alone determine', '单独决定'], ['have no effect on', '不影响']],
    4: [concepts.kp18, concepts.kp9]
  })
];
