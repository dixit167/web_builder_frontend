export default function CopyLinkButton({ url }) {
  const copyLink = async () => {
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      alert('Link copied to clipboard');
    } catch (error) {
      alert('Unable to copy link.');
    }
  };

  return (
    <button type="button" className="btn btn-outline-secondary btn-copy" onClick={copyLink}>
      Copy shop link
    </button>
  );
}
