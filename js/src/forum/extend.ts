import Extend from 'flarum/common/extenders';
import CrossReferenceEventPost from './components/CrossReferenceEventPost';
import DiscussionReferencedNotification from './components/DiscussionReferencedNotification';

export default [
  new Extend.PostTypes().add('crossReference', CrossReferenceEventPost),
  new Extend.Notification().add('discussionReferenced', DiscussionReferencedNotification),
];
