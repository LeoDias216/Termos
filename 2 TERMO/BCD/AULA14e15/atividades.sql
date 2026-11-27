-- Active: 1788519236873@@127.0.0.1@3308@smartcoffee_procedures_leo
-- ATIVIDADE AMPLIADA - AULAS 14 E 15
-- Aluno: Leonardo Henrique Dias
-- Turma: 2DEVIS

-- 1. Function calcular_total_item

DELIMITER $$
CREATE FUNCTION calcular_total_item
(p_preco DECIMAL(10,2), p_quantidade INT)
RETURNS DECIMAL(10,2)
DETERMINISTIC
BEGIN
    RETURN p_preco * p_quantidade;
END $$


-- 2. Function classificar_fidelidade

DELIMITER $$
CREATE FUNCTION classificar_fidelidade_cliente
(p_pontos INT)
RETURNS varchar(20)
DETERMINISTIC
BEGIN
    IF p_pontos >= 2000 THEN
        RETURN 'RUBI';
    ELSEIF p_pontos >= 1000 THEN
        RETURN 'DIAMANTE';
    ELSEIF p_pontos >= 500 THEN
        RETURN 'OURO';
    ELSEIF p_pontos >= 200 THEN
        RETURN 'PRATA';
    ELSE
        RETURN 'BRONZE';
    END IF;
END $$


-- 3. Function calcular_desconto

DELIMITER $$
CREATE FUNCTION calcular_desconto_produto
(
    p_valor DECIMAL(10,2),
    p_pontos INT
)
RETURNS DECIMAL(10,2)
DETERMINISTIC
BEGIN
    DECLARE v_percentual DECIMAL (5,2);
    IF p_pontos >= 2000 THEN
        SET v_percentual = 0.20;
    ELSEIF p_pontos >= 1000 THEN
        SET v_percentual = 0.15;
    ELSEIF p_pontos >= 500 THEN
        SET v_percentual = 0.10;
    ELSEIF p_pontos >= 200 THEN
        SET v_percentual = 0.05;
    ELSE
        SET v_percentual = 0;
    END IF;
    RETURN p_valor * v_percentual;
END $$


-- 4. Function situacao_estoque

DELIMITER $$
CREATE FUNCTION situacao_estoque (e_quantidade INT)
RETURNS VARCHAR(30)
DETERMINISTIC
BEGIN
    IF e_quantidade <= 5 THEN
        RETURN 'ESTOQUE CRÍTICO!';
    ELSEIF e_quantidade <= 10 THEN
        RETURN 'ESTOQUE BAIXO!';
    ELSE
        RETURN 'ESTOQUE OK';
    END IF;
END $$


-- 5. Testar todas em SELECT

SELECT nome, preco, calcular_total_item(preco, 5) AS Total_5_Unidades FROM produto;

SELECT nome,pontos_fidelidade, classificar_fidelidade_cliente (pontos_fidelidade) AS Nível from cliente;

SELECT calcular_desconto_produto (200.00, 1200) AS Valor_Desconto;

-- SELECT id_produto, quantidade, situacao_estoque(quantidade) AS Estoque_Atual from estoque; 

SELECT E.ID_PRODUTO, P.NOME AS PRODUTO, E.QUANTIDADE, SITUACAO_ESTOQUE(E.QUANTIDADE) AS STATUS_ESTOQUE FROM ESTOQUE AS E
INNER JOIN PRODUTO AS P
ON E.ID_PRODUTO = P.ID_PRODUTO
ORDER BY ID_PRODUTO;


-- 6. Criar auditoria_preco

CREATE TABLE AUDITORIA_PRECO (
    ID_AUDITORIA INT AUTO_INCREMENT,
    ID_PRODUTO INT NOT NULL,
    PRECO_ANTERIOR DECIMAL(10,2),
    PRECO_NOVO DECIMAL(10,2),
    ALTERADO_EM DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT PK_ID_AUDITORIA PRIMARY KEY (ID_AUDITORIA),
    CONSTRAINT FK_PRODUTO FOREIGN KEY (ID_PRODUTO) REFERENCES PRODUTO (ID_PRODUTO)
);


-- 7. Trigger AFTER UPDATE de preço

DELIMITER $$
CREATE TRIGGER TRG_PRODUTO_PRECO_UPDATE
AFTER UPDATE ON PRODUTO
FOR EACH ROW
BEGIN
    IF OLD.PRECO <> NEW.PRECO THEN
        INSERT INTO AUDITORIA_PRECO (ID_PRODUTO, PRECO_ANTERIOR, PRECO_NOVO)
        VALUES (NEW.ID_PRODUTO, OLD.PRECO, NEW.PRECO);
    END IF;
END $$
DELIMITER ;

SELECT ID_PRODUTO, NOME, PRECO FROM produto
WHERE ID_PRODUTO = 1;

UPDATE PRODUTO
SET PRECO = 10.50
WHERE ID_PRODUTO = 1;

SELECT * FROM AUDITORIA_PRECO
ORDER BY ID_AUDITORIA DESC;

UPDATE PRODUTO
SET PRECO = 17
WHERE ID_PRODUTO = 5;


-- 8. Trigger BEFORE UPDATE impedindo estoque negativo

DELIMITER $$
CREATE TRIGGER TRG_ESTOQUE_BEFORE_UPDATE
BEFORE UPDATE ON ESTOQUE
FOR EACH ROW
BEGIN
    IF NEW.QUANTIDADE < 0 THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'ESTOQUE NÃO PODE FICAR NEGATIVO';
    END IF;
END $$
DELIMITER ;


-- 9. Criar log_exclusao_produto

CREATE TABLE LOG_EXCLUSAO_PRODUTO
(
    ID_LOG INT AUTO_INCREMENT,
    ID_PRODUTO INT,
    NOME_PRODUTO VARCHAR(120),
    EXCLUIDO_EM DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT PK_ID_LOG PRIMARY KEY (ID_LOG),
    CONSTRAINT FK_PRODUTO_ID FOREIGN KEY (ID_PRODUTO) REFERENCES PRODUTO (ID_PRODUTO)
);


-- 10. Trigger AFTER DELETE

DELIMITER $$
CREATE TRIGGER TRG_PRODUTO_AFTER_DELETE
AFTER DELETE ON PRODUTO
FOR EACH ROW
BEGIN
    INSERT INTO LOG_EXCLUSAO_PRODUTO(ID_PRODUTO, NOME_PRODUTO)
    VALUES (OLD.ID_PRODUTO, OLD.NOME);
END $$
DELIMITER ;


-- 11. Demonstrar operação bloqueada

UPDATE ESTOQUE
SET quantidade = -1
WHERE ID_PRODUTO = 1;


-- 12. Demonstrar histórico gerado automaticamente

-- INSERT INTO PRODUTO (ID_CATEGORIA, NOME, PRECO, ATIVO) VALUES (1, 'CAFÉ AMERICANO', 8.00, TRUE);

-- SELECT * FROM PRODUTO;

-- DELETE FROM PRODUTO
-- WHERE ID_PRODUTO = 6;

INSERT INTO LOG_EXCLUSAO_PRODUTO(ID_PRODUTO, NOME_PRODUTO) VALUES (1, 'TESTE');
SELECT * FROM LOG_EXCLUSAO_PRODUTO;

DELETE FROM LOG_EXCLUSAO_PRODUTO
WHERE ID_LOG = 1;


-- 13. SHOW TRIGGERS

SHOW TRIGGERS;


-- 14. SHOW CREATE TRIGGER

SHOW CREATE TRIGGER TRG_PRODUTO_AFTER_DELETE;


-- 15. Explique: Function x Procedure x View x Trigger

-- Function: É uma função criada que pode ser utlizada no banco de dados como uma operação resumida, sendo aplicada em calculos ou classificação.
-- Procedure: É um conjunto de etapas que formam um processo, geralmente utilizado quando se tem ações repetidas ou parâmetros padronizados.
-- View: E uma consulta reutilizável que mostra o que foi adicionado no banco de dados com SELECT.
-- Trigger: É um sistema de rotina que sempre se aciona quando um INSERT, UPDATE ou DELETE acontece.


-- 16. Cite 3 regras em que CHECK/UNIQUE/FK seriam melhores que Trigger

-- O Check seria melhor em situações simples de verificações, como verificar se um valor não está abaixo de zero.
-- O Unique torna as informações como únicas, evitando que se repitam.
-- O FK garante que certas informações não referenciem chaves primárias inexistentes.


-- DESAFIO: crie uma automação própria e justifique a escolha do recurso

-- Se eu fosse criar uma automação, utilizaria bastante o Trigger para registrar históricos de alterações na maioria das tabelas, facilitando analisar o que foi feito e o que foi atualizado.