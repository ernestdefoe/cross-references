import app from 'flarum/forum/app';
import { extend } from 'flarum/common/extend';
import DiscussionPage from 'flarum/forum/components/DiscussionPage';

import CrossRefSidebar from './components/CrossRefSidebar';
import addPostNumberChip from './addPostNumberChip';
import labelPreviewReferences from './labelPreviewReferences';

export { default as extend } from './extend';

app.initializers.add('ernestdefoe-cross-references', () => {
  addPostNumberChip();
  labelPreviewReferences();

  /* Sidebar widget — render after the existing sidebar items so we don't
   * displace tag controls or moderation controls. Priority -100 puts us at
   * the bottom of the column. */
  extend(DiscussionPage.prototype, 'sidebarItems', function (items) {
    const discussion = this.discussion;
    if (!discussion) return;
    items.add('crossReferences', m(CrossRefSidebar, { discussionId: discussion.id() }), -100);
  });
});
