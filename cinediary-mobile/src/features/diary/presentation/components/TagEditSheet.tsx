import { useState } from 'react';

import { strings } from '@/shared/i18n';
import { Button, OverlaySheet } from '@/shared/ui';
import { addTag } from '../../domain/diary';
import { TagField } from './TagField';

/** As tags do registro num cartão colado no teclado, como a review e o "Vi com…". */
export function TagEditSheet({
  initialTags,
  onDone,
  onClose,
}: {
  initialTags: string[];
  onDone: (tags: string[]) => void;
  onClose: () => void;
}) {
  const [tags, setTags] = useState(initialTags);
  const [typed, setTyped] = useState('');

  const done = () => {
    const next = addTag(tags, typed);
    if (next.join(',') !== initialTags.join(',')) onDone(next);
    onClose();
  };

  return (
    <OverlaySheet
      title={strings.diary.tagsTitle}
      onClose={done}
      onBackdropPress={done}
      fixedHeight
      footer={<Button label={strings.common.done} onPress={done} fullWidth />}
    >
      <TagField tags={tags} onChange={setTags} typed={typed} onTypedChange={setTyped} autoFocus />
    </OverlaySheet>
  );
}
