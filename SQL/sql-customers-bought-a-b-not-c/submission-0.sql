-- Write your query below

select customer_id , customer_name from customers c
where  exists (select 1 from orders o where o.customer_id=c.customer_id and product_name='A' )
and exists (select 1 from orders o where o.customer_id = c.customer_id and product_name='B')
and not exists (select 1 from orders o where o.customer_id = c.customer_id and product_name='C')
order by customer_name