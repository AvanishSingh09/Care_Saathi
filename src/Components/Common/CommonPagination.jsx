import { Pagination } from 'antd';

const itemRender = (_, type, originalElement) => {
  if (type === 'prev') return <a>Previous</a>;
  if (type === 'next') return <a>Next</a>;

  return originalElement;
};  

function CommonPagination({
  page,
  pageSize,
  total,
  setPage,
  setPageSize     
}) {
  return (
    <Pagination
      current={page}
      pageSize={pageSize}
      total={total}
      itemRender={itemRender}
      showSizeChanger
      pageSizeOptions={[5, 10, 20, 50, 100]}
      onChange={(newPage, newPageSize) => {
        setPage(newPage);
        setPageSize(newPageSize);
      }}
      showTotal={(total, range) =>
        `Showing ${range[0]}-${range[1]} of ${total} records`
      }
    />
  );
}

export default CommonPagination;